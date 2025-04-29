import React from 'react';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { PromoI } from '../../../model/types';
import {
  useDeletePromoMutation,
  useGetAllPromoQuery,
} from '../../../api/PromoTableApi';
import { addNotification } from '../../../../../../../../../../store/Notifications/notificationsSlice';
import { useAppDispatch } from '../../../../../../../../../../store/store';

interface PromoListRowProps {
  promo: PromoI;
  onClick: (promo: PromoI) => void;
}

const PromoListRow: React.FC<PromoListRowProps> = ({ promo, onClick }) => {
  const dispatch = useAppDispatch();
  const [deletePromo] = useDeletePromoMutation();
  const { refetch } = useGetAllPromoQuery();

  const handleClick = () => {
    onClick(promo);
  };

  const handleDelete = async () => {
    try {
      const res = await deletePromo(promo.id)
        .unwrap()
        .then(() => {
          refetch();
          dispatch(
            addNotification({
              message: 'Промоакция успешно удалена',
              styles: 'SUCCESS',
            }),
          );
        })
        .catch(() => {
          dispatch(
            addNotification({
              message: 'Ошибка удаления промо акции',
              styles: 'ERROR',
            }),
          );
        });
      return res;
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Ошибка удаления промо акции',
          styles: 'ERROR',
        }),
      );
    }
  };

  return (
    <>
      <TableCell>{promo.id ?? ''}</TableCell>
      <TableCell>{promo.name ?? ''}</TableCell>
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
};

export default PromoListRow;
