import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import React from 'react';
import {
  useDeleteAdminMutation,
  useGetAdminRolesQuery,
  useGetAllAdminsQuery,
} from '../../api/AdminsTable';
import { AdminI, AdminRoleEnum } from '../../model/types';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

import { useShowAlert } from '@common/hooks';

interface Props {
  admin: AdminI;
  onEditRoles: (admin: AdminI) => void;
}

function AdminRow({ admin, onEditRoles }: Props) {
  const { data: roles } = useGetAdminRolesQuery(admin.id);
  const [deleteAdmin] = useDeleteAdminMutation();
  const { refetch } = useGetAllAdminsQuery();

  const showAlert = useShowAlert();

  const handleDelete = async () => {
    try {
      const res = await deleteAdmin(admin.id).unwrap();
      if (res === 'Successfully deleted admin') {
        refetch();
        showAlert({
          message: 'Администратор успешно удален',
          type: 'SUCCESS',
          delay: 8000,
        });
      } else {
        throw new Error('Error with admin deletion');
      }
    } catch (e) {
      showAlert({
        message: 'Ошибка удаления администратора',
        type: 'ERROR',
        delay: 8000,
      });
    }
  };

  return (
    <>
      <TableCell>{admin.id ?? ''}</TableCell>
      <TableCell>{admin.name ?? ''}</TableCell>
      <TableCell>{admin.lastName ?? ''}</TableCell>
      <TableCell>{admin.phone ?? ''}</TableCell>
      <TableCell
        style={{
          maxWidth: '150px',
          whiteSpace: 'normal',
        }}
      >
        {roles && roles.length > 0
          ? roles
              .map(
                (role) => AdminRoleEnum[role.authority] ?? role.authority ?? '',
              )
              .join(', ')
          : 'Нет ролей'}
      </TableCell>
      <TableCell>
        <Tooltip title="Изменить администратора">
          <IconButton onClick={() => onEditRoles(admin)}>
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Удалить администратора">
          <IconButton onClick={handleDelete} aria-label="delete">
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </TableCell>
    </>
  );
}

export default AdminRow;
