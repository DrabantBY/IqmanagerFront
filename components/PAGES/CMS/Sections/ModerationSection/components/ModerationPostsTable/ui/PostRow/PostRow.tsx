import React, { useState } from 'react';
import TableCell from '@mui/material/TableCell';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import EditIcon from '@mui/icons-material/Edit';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import { useSelector } from 'react-redux';
import { addNotification } from '../../../../../../../../../store/Notifications/notificationsSlice';
import { PostI, StatusEnum } from '../../model/types';
import { useLazySwitchPostBlockStatusQuery } from '../../api/ModerationPostsTableApi';
import { setIsPostStatusUpdatedWithFiltersApplied } from '../../../../../../../../../store/CMS/cmsSlice';
import {
  AppState,
  useAppDispatch,
} from '../../../../../../../../../store/store';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import PostSideInfoModal from '../PostSideInfoModal';

interface PostRowProps {
  post: PostI;
  refetch: () => void;
  onClick: (post: PostI) => void;
  onPerformerChange: (post: PostI) => void;
}

const PostRow: React.FC<PostRowProps> = ({ post, refetch, onClick, onPerformerChange }) => {
  const [switchPostBlockStatus] = useLazySwitchPostBlockStatusQuery();
  const dispatch = useAppDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cmsState = useSelector((state: AppState) => state.CMS);
  const isPostsOnModerationFiltersApplied =
    cmsState.isPostsOnModerationFiltersApplied;

  const handleBlockClick = async () => {
    try {
      switchPostBlockStatus(post.id)
        .unwrap()
        .then(() => {
          if (isPostsOnModerationFiltersApplied) {
            dispatch(setIsPostStatusUpdatedWithFiltersApplied(true));
          } else {
            refetch();
          }
          dispatch(
            addNotification({
              message: 'Статус блокировки поста изменен',
              styles: 'SUCCESS',
            }),
          );
        })
        .catch((err) => {
          if (err.data === 'Post block status switched') {
            if (isPostsOnModerationFiltersApplied) {
              dispatch(setIsPostStatusUpdatedWithFiltersApplied(true));
            } else {
              refetch();
            }
            dispatch(
              addNotification({
                message: 'Статус блокировки поста изменен',
                styles: 'SUCCESS',
              }),
            );
          } else {
            dispatch(
              addNotification({
                message: 'Произошла ошибка с блокировкой поста',
                styles: 'ERROR',
              }),
            );
          }
        });
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Произошла ошибка с блокировкой поста',
          styles: 'ERROR',
        }),
      );
    }
  };

  const handleChangeStatusClick = () => {
    onClick(post);
  };

  const handleChangePerformerClick = () => {
    onPerformerChange(post);
  };

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      <TableCell>{post.id ?? ''}</TableCell>
      <TableCell>{post.name ?? ''}</TableCell>
      <TableCell>{post.performer ?? ''}</TableCell>
      <TableCell>{post.phone ?? ''}</TableCell>
      <TableCell>
        {(post.country ?? '') + ' / ' + (post.region ?? '')}
      </TableCell>
      <TableCell>{post.category ?? ''}</TableCell>
      <TableCell align="center">
        <Checkbox checked={Boolean(post.hasContract)} disabled />
      </TableCell>
      <TableCell>
        {post.dateCreation
          ? new Date(post.dateCreation).toLocaleDateString()
          : ''}
      </TableCell>
      <TableCell>
        {post.dateEdit ? new Date(post.dateEdit).toLocaleDateString() : ''}
      </TableCell>
      <TableCell>{StatusEnum[post.status] ?? post.status ?? ''}</TableCell>
      <TableCell align="center">
        <Tooltip
          title={post.blocked ? 'Разблокировать пост' : 'Заблокировать пост'}
        >
          <IconButton
            onClick={handleBlockClick}
            color={post.blocked ? 'secondary' : 'primary'}
            size="small"
          >
            {post.blocked ? <LockIcon /> : <LockOpenIcon />}
          </IconButton>
        </Tooltip>
        <Tooltip title="Изменить пост">
          <IconButton
            onClick={handleChangeStatusClick}
            color="primary"
            size="small"
          >
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Изменить исполнителя">
          <IconButton
            onClick={handleChangePerformerClick}
            color="primary"
            size="small"
          >
            <ManageAccountsIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Доп. информация">
          <IconButton onClick={handleOpenModal} color={'primary'}>
            <InfoOutlinedIcon />
          </IconButton>
        </Tooltip>
      </TableCell>
      {isModalOpen && (
        <PostSideInfoModal
          postId={post.id}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default PostRow;
