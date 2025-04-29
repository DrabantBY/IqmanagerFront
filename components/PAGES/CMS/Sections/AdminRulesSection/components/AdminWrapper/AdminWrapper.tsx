import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import {
  setAdminRulesStatus,
  setSelectedAdmin,
} from '../../../../../../../store/CMS/cmsSlice';
import { AppState } from '../../../../../../../store/store';
import UpdateAdmin from './UpdateAdmin/UpdateAdmin';
import CreateAdmin from './CreateAdmin/CreateAdmin';

const AdminWrapper: React.FC = () => {
  const dispatch = useDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const adminStatus = cmsState.adminStatus;
  const selectedAdmin = cmsState.selectedAdmin;
  const [isDialogOpen, setDialogOpen] = useState(!!adminStatus);

  const handleDialogClose = () => {
    setDialogOpen(false);
    dispatch(setAdminRulesStatus(null));
    dispatch(setSelectedAdmin(null));
  };

  useEffect(() => {
    if (adminStatus) {
      setDialogOpen(true);
    }
  }, [adminStatus]);

  return (
    <Dialog
      open={isDialogOpen}
      onClose={handleDialogClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {adminStatus === 'create'
          ? 'Добавить администратора'
          : 'Изменить администратора'}
        <IconButton
          aria-label="close"
          onClick={handleDialogClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <div className="promo-form-wrapper">
          {adminStatus === 'create' && (
            <CreateAdmin handleDialogClose={handleDialogClose} />
          )}
          {adminStatus === 'update' && selectedAdmin && (
            <UpdateAdmin
              admin={selectedAdmin}
              adminId={selectedAdmin.id}
              handleDialogClose={handleDialogClose}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AdminWrapper;
