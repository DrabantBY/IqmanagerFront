import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import React from 'react';
import { SEOPost } from '../../model/types';
import { useDispatch, useSelector } from 'react-redux';
import { AppState, useAppDispatch } from '../../../../../../../../store/store';
import {
  setSelectedSEOPost,
  setSEOFormStatus,
} from '../../../../../../../../store/CMS/cmsSlice';
import { useDeleteSeoPostByIdMutation } from '../../api/SEOTableApi';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';

interface Props {
  post: SEOPost;
  refetch: () => void;
}

function PostRow({ post, refetch }: Props) {
  const dispatch = useAppDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const SEOFormStatus = cmsState.SEOFormStatus;
  const [deleteSEO] = useDeleteSeoPostByIdMutation();

  const handleClick = () => {
    if (SEOFormStatus !== 'update') {
      dispatch(setSEOFormStatus('update'));
      dispatch(setSelectedSEOPost(post));
    } else {
      dispatch(setSelectedSEOPost(post));
    }
  };

  const handleDelete = async () => {
    try {
      const res = await deleteSEO(post.id)
        .unwrap()
        .then((res) => {
          if (res.ok) {
            refetch();
            dispatch(
              addNotification({
                message: 'SEO Пост успешно удален',
                styles: 'SUCCESS',
              }),
            );
          }
        });
      return res;
    } catch (e) {
      if (e.data === 'Successfully') {
        refetch();
        dispatch(
          addNotification({
            message: 'SEO Пост успешно удален',
            styles: 'SUCCESS',
          }),
        );
      } else {
        dispatch(
          addNotification({
            message: 'Ошибка удаления промо акции',
            styles: 'ERROR',
          }),
        );
      }
    }
  };

  return (
    <>
      <TableCell>{(post.id ?? '') + ' / ' + (post.postId ?? '')}</TableCell>
      <TableCell>{post.name ?? ''}</TableCell>
      <TableCell>
        {post.date ? new Date(post.date).toLocaleDateString() : ''}
      </TableCell>
      <TableCell>
        {post.country
          ? `${post.country}${post.region ? ' / ' + post.region : ''}`
          : ''}
      </TableCell>
      <TableCell>{post.title ?? ''}</TableCell>
      <TableCell>{post.description ?? ''}</TableCell>
      <TableCell>{post.turbo ?? ''}</TableCell>
      <TableCell>{post.link ?? ''}</TableCell>
      <TableCell>{post.uploadStatus ?? ''}</TableCell>
      <TableCell>{post.uploadMode ?? ''}</TableCell>
      <TableCell align="right">
        <Tooltip title="Редактировать промо акцию">
          <IconButton onClick={handleClick} aria-label="edit">
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Удалить промо акцию">
          <IconButton onClick={handleDelete} aria-label="delete">
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </TableCell>
    </>
  );
}

export default PostRow;
