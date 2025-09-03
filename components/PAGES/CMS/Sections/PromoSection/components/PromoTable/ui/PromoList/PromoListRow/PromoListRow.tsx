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

import { useShowAlert } from '@common/hooks';

interface PromoListRowProps {
  promo: PromoI;
  onClick: (promo: PromoI) => void;
}

const PromoListRow: React.FC<PromoListRowProps> = ({ promo, onClick }) => {
  const [deletePromo] = useDeletePromoMutation();
  const { refetch } = useGetAllPromoQuery();
  const showAlert = useShowAlert();
  const handleClick = () => {
    onClick(promo);
  };

  const handleDelete = async () => {
    try {
      const res = await deletePromo(promo.id)
        .unwrap()
        .then(() => {
          refetch();
          showAlert({
            message: 'Промоакция успешно удалена',
            type: 'SUCCESS',
            delay: 8000,
          });
        })
        .catch(() => {
          showAlert({
            message: 'Ошибка удаления промо акции',
            type: 'ERROR',
            delay: 8000,
          });
        });
      return res;
    } catch {
      showAlert({
        message: 'Ошибка удаления промо акции',
        type: 'ERROR',
        delay: 8000,
      });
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
