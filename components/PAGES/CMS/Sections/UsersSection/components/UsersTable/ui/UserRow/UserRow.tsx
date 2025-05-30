import React from 'react';
import TableCell from '@mui/material/TableCell';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import { UserI } from '../../model/types';
import { useLazySwitchUserBlockStatusQuery } from '../../api/UsersTableApi';
import { addNotification } from '../../../../../../../../../store/Notifications/notificationsSlice';
import { useAppDispatch } from '../../../../../../../../../store/store';

interface UserRowProps {
  user: UserI;
  refetch: () => void;
}

const UserRow: React.FC<UserRowProps> = ({ user, refetch }) => {
  const [switchUserBlockStatus] = useLazySwitchUserBlockStatusQuery();
  const dispatch = useAppDispatch();

  const handleBlockClick = async () => {
    try {
      switchUserBlockStatus(user.id)
        .unwrap()
        .then(() => {
          refetch();
          dispatch(
            addNotification({
              message: 'Статус Заказчика изменен',
              styles: 'SUCCESS',
            }),
          );
        })
        .catch((err) => {
          if (err.data === 'User block status switched') {
            refetch();
            dispatch(
              addNotification({
                message: 'Статус Заказчика изменен',
                styles: 'SUCCESS',
              }),
            );
          } else {
            dispatch(
              addNotification({
                message: 'Произошла ошибка с изменением статуса Заказчика',
                styles: 'ERROR',
              }),
            );
          }
        });
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Произошла ошибка с изменением статуса Заказчика',
          styles: 'ERROR',
        }),
      );
    }
  };

  return (
    <>
      <TableCell>
        {user.id ?? ''}
      </TableCell>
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
