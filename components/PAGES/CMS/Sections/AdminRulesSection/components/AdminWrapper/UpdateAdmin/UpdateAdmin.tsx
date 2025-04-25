import React, { useState, useEffect } from 'react';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';
import { LoaderMain } from '../../../../../../../UI/Loaders/LoaderMain';
import {
  useChangeAdminRoleMutation,
  useGetAdminRolesQuery,
  useGetAllAdminsQuery,
  useGetAllRolesQuery,
} from '../../AdminsTable/api/AdminsTable';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import { AdminI, AdminRoleEnum } from '../../AdminsTable/model/types';
import { TextField } from '@mui/material';
import { ADMIN_SERVER_BASE } from '../../../../../../../../consts/url';
import { useAppDispatch } from '../../../../../../../../store/store';

interface UpdateAdminProps {
  admin: AdminI;
  adminId: number;
  handleDialogClose: () => void;
}

function UpdateAdmin({ admin, adminId, handleDialogClose }: UpdateAdminProps) {
  const dispatch = useAppDispatch();

  const {
    data: rolesAdmin,
    isLoading: isLoadingAdminRoles,
    refetch: refetchAdminRolesById,
  } = useGetAdminRolesQuery(adminId);
  const { data: allRoles, isLoading: isLoadingAllRoles } =
    useGetAllRolesQuery();
  const [triggerChange, { isLoading: isSaving }] = useChangeAdminRoleMutation();
  const { refetch } = useGetAllAdminsQuery();

  const [selectedRoles, setSelectedRoles] = useState<number[]>([]);
  const [name, setName] = useState(admin.name ?? '');
  const [lastName, setLastName] = useState(admin.lastName ?? '');
  const [phone, setPhone] = useState(admin.phone ?? '');

  useEffect(() => {
    if (rolesAdmin) {
      const currentRoles = rolesAdmin.map((role) => role.id);
      setSelectedRoles(currentRoles);
    }
  }, [rolesAdmin]);

  const handleRoleChange = (roleId: number) => {
    if (selectedRoles.includes(roleId)) {
      setSelectedRoles(selectedRoles.filter((id) => id !== roleId));
    } else {
      setSelectedRoles([...selectedRoles, roleId]);
    }
  };

  const handleSubmitForm = async () => {
    try {
      await triggerChange({ adminId, rolesId: selectedRoles })
        .then(() => {
          const dataAdmin = {
            name,
            lastName,
            phone,
          };

          fetch(`${ADMIN_SERVER_BASE}/api/addAdminData?id=${adminId}`, {
            method: 'POST',
            credentials: 'include',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(dataAdmin),
          });
        })
        .then(() => {
          refetch();
          refetchAdminRolesById();
          dispatch(
            addNotification({
              message: 'Администратор успешно изменен',
              styles: 'SUCCESS',
            }),
          );
          handleDialogClose();
        })
        .catch((err) => {
          if (err.data === 'Successfully changed role') {
            refetch();
            refetchAdminRolesById();
            dispatch(
              addNotification({
                message: 'Администратор успешно изменен',
                styles: 'SUCCESS',
              }),
            );
            handleDialogClose();
          } else {
            dispatch(
              addNotification({
                message: 'Ошибка изменения администратора',
                styles: 'ERROR',
              }),
            );
          }
        });
    } catch (err) {
      dispatch(
        addNotification({
          message: 'Ошибка изменения администратора',
          styles: 'ERROR',
        }),
      );
    }
  };

  return (
    <article className="bg-white rounded-sm p-5">
      {isLoadingAdminRoles || isLoadingAllRoles ? (
        <LoaderMain />
      ) : (
        <>
          <h3>Изменение личных данных администратора</h3>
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
          <h3>Изменение ролей администратора</h3>
          <div>
            {allRoles?.map((role) => (
              <FormControlLabel
                key={role.id}
                control={
                  <Checkbox
                    checked={selectedRoles.includes(role.id)}
                    onChange={() => handleRoleChange(role.id)}
                    name={role.authority}
                  />
                }
                label={AdminRoleEnum[role.authority] || role.authority || ''}
              />
            ))}
          </div>

          <Button
            variant="outlined"
            onClick={handleSubmitForm}
            disabled={isSaving}
          >
            Сохранить изменния
          </Button>
        </>
      )}
    </article>
  );
}

export default UpdateAdmin;
