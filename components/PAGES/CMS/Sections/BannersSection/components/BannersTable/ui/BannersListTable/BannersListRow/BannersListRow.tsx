import TableCell from '@mui/material/TableCell';
import Checkbox from '@mui/material/Checkbox';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import React from 'react';
import { useDispatch } from 'react-redux';
import { addNotification } from '../../../../../../../../../../store/Notifications/notificationsSlice';
import { useDeleteBannerMutation, useGetAllBannersQuery } from '../../../api/BannersTableApi';
import { BannerI } from '../../../model/types';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { ADMIN_SERVER_BASE } from '../../../../../../../../../../consts/url';

interface BannersListRowPropsI {
  banner: BannerI;
  onClick: (banner: BannerI) => void;
}

function BannersListRow({ banner, onClick }: BannersListRowPropsI) {
  const dispatch = useDispatch();
  const [deleteBanner] = useDeleteBannerMutation();
  const { refetch } = useGetAllBannersQuery();

  const handleDelete = async () => {
    try {
      const res = await deleteBanner(banner.id).unwrap();
      refetch();
      dispatch(
          addNotification({
            message: 'Баннер успешно удален',
            styles: 'SUCCESS',
          })
      );
      return res;
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Ошибка удаления баннера',
          styles: 'ERROR',
        })
      );
    }
  };

  const handleEdit = () => {
    onClick(banner);
  };

  return (
    <>
      <TableCell>{banner.id ?? ''}</TableCell>
      <TableCell>{banner.title ?? ''}</TableCell>
      <TableCell>
        <Checkbox
          checked={banner.linkPresence ?? false}
          disabled
        />
      </TableCell>
      <TableCell>{banner.linkAddress ?? ''}</TableCell>
      <TableCell>{banner.linkInscription ?? ''}</TableCell>
      <TableCell>{banner.serialNumber ?? ''}</TableCell>
      <TableCell>
        <Checkbox
          checked={banner.bannerVisible ?? false}
          disabled
        />
      </TableCell>
      <TableCell>
        {banner.bannerBackgroundImage ? (
          <img
            src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${banner.bannerBackgroundImage}`}
            alt="Background"
            className="rounded-lg w-[150px]"
          />
        ) : (
          'Нет изображения'
        )}
      </TableCell>
      <TableCell align="right">
        <Tooltip title="Редактировать баннер">
          <IconButton onClick={handleEdit} aria-label="edit">
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Удалить баннер">
          <IconButton onClick={handleDelete} aria-label="delete">
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </TableCell>
    </>
  );
}

export default BannersListRow;
