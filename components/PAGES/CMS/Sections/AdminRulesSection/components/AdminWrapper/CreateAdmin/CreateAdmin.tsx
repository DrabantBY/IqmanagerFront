import React, { useState } from 'react';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';
import { LoaderMain } from '../../../../../../../UI/Loaders/LoaderMain';
import {
  useGetAllAdminsQuery,
  useGetAllRolesQuery,
} from '../../AdminsTable/api/AdminsTable';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Box from '@mui/material/Box';
import { ADMIN_SERVER_BASE } from '../../../../../../../../consts/url';
import { AdminRoleEnum } from '../../AdminsTable/model/types';
import { useAppDispatch } from '../../../../../../../../store/store';

interface Props {
  handleDialogClose: () => void;
}

function CreateAdmin({ handleDialogClose }: Props) {
  const dispatch = useAppDispatch();
  const { data: allRoles } = useGetAllRolesQuery();
  const { refetch } = useGetAllAdminsQuery();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleChange = (role: string) => {
    if (selectedRoles.includes(role)) {
      setSelectedRoles(selectedRoles.filter((r) => r !== role));
    } else {
      setSelectedRoles([...selectedRoles, role]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password || selectedRoles.length === 0) {
      dispatch(
        addNotification({
          message:
            'Пожалуйста, заполните все поля и выберите хотя бы одну роль.',
          styles: 'ERROR',
        }),
      );
      return;
    }

    setIsLoading(true);

    try {
      const userAuthDataDTO = {
        username,
        password,
        roles: selectedRoles,
      };

      const res = await fetch(`${ADMIN_SERVER_BASE}/api/register`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userAuthDataDTO),
      });

      const id = await res.text();
      const dataAdmin = {
        name,
        lastName,
        phone,
      };

      const resAddData = await fetch(
        `${ADMIN_SERVER_BASE}/api/addAdminData?id=${id}`,
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dataAdmin),
        },
      );

      if (res.ok && resAddData.ok) {
        refetch();
        handleDialogClose();
        dispatch(
          addNotification({
            message: 'Администратор успешно создан',
            styles: 'SUCCESS',
          }),
        );
        setUsername('');
        setPassword('');
        setName('');
        setLastName('');
        setSelectedRoles([]);
      } else {
        throw new Error('Ошибка при создании администратора');
      }
    } catch (err) {
      dispatch(
        addNotification({
          message: 'Ошибка создания администратора',
          styles: 'ERROR',
        }),
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-sm p-5">
      {isLoading ? (
        <LoaderMain />
      ) : (
        <>
          <h3>Создание администратора</h3>
          <TextField
            autoComplete="off"
            label="Имя пользователя"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            fullWidth
            margin="normal"
          />
          <TextField
            autoComplete="off"
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            margin="normal"
          />
          <h4>Личные данные</h4>
          <TextField
            autoComplete="off"
            label="Имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            margin="normal"
          />
          <TextField
            autoComplete="off"
            label="Фамилия"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            fullWidth
            margin="normal"
          />
          <TextField
            autoComplete="off"
            label="Телефон +79999999999"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            fullWidth
            margin="normal"
          />
          <h4>Роли</h4>
          <Box>
            {allRoles?.map((role) => (
              <FormControlLabel
                key={role.id}
                control={
                  <Checkbox
                    checked={selectedRoles.includes(role.authority)}
                    onChange={() => handleRoleChange(role.authority)}
                    name={role.authority}
                  />
                }
                label={AdminRoleEnum[role.authority] || role.authority || ''}
              />
            ))}
          </Box>
          <Button
            variant="outlined"
            onClick={handleSubmit}
            disabled={isLoading}
          >
            Создать администратора
          </Button>
        </>
      )}
    </div>
  );
}

export default CreateAdmin;
