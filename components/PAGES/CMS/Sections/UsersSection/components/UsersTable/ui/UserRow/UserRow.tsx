import React from 'react';
import TableCell from '@mui/material/TableCell';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import { UserI } from '../../model/types';
import { useLazySwitchUserBlockStatusQuery } from '../../api/UsersTableApi';

import { useShowAlert } from '@common/hooks';

interface UserRowProps {
  user: UserI;
  refetch: () => void;
}

const UserRow: React.FC<UserRowProps> = ({ user, refetch }) => {
  const [switchUserBlockStatus] = useLazySwitchUserBlockStatusQuery();
  const showAlert = useShowAlert();

  const handleBlockClick = async () => {
    try {
      switchUserBlockStatus(user.id)
        .unwrap()
        .then(() => {
          refetch();

          showAlert({
            message: 'Статус Заказчика изменен',
            type: 'SUCCESS',
            delay: 8000,
          });
        })
        .catch((err) => {
          if (err.data === 'User block status switched') {
            refetch();

            showAlert({
              message: 'Статус Заказчика изменен',
              type: 'SUCCESS',
              delay: 8000,
            });
          } else {
            showAlert({
              message: 'Произошла ошибка с изменением статуса Заказчика',
              type: 'ERROR',
              delay: 8000,
            });
          }
        });
    } catch {
      showAlert({
        message: 'Произошла ошибка с изменением статуса Заказчика',
        type: 'ERROR',
        delay: 8000,
      });
    }
  };

  return (
    <>
      <TableCell>{user.id ?? ''}</TableCell>
      <TableCell>{(user.name ?? '') + ' ' + (user.lastName ?? '')}</TableCell>
      <TableCell>{user.phone ?? ''}</TableCell>
      <TableCell>{user.email ?? ''}</TableCell>
      <TableCell>
        {(user.country ?? '') +
          ' ' +
          (user.region ?? '') +
          ' ' +
          (user.city ?? '')}
      </TableCell>
      <TableCell align="center">
        <Checkbox checked={Boolean(user.agent)} disabled />
      </TableCell>
      <TableCell>{user.web ?? ''}</TableCell>
      <TableCell align="center">
        <Tooltip
          title={
            user.blocked
              ? 'Разблокировать заказчика'
              : 'Заблокировать заказчика'
          }
        >
          <IconButton
            onClick={handleBlockClick}
            color={user.blocked ? 'secondary' : 'primary'}
          >
            {user.blocked ? <LockIcon /> : <LockOpenIcon />}
          </IconButton>
        </Tooltip>
      </TableCell>
    </>
  );
};

export default UserRow;
