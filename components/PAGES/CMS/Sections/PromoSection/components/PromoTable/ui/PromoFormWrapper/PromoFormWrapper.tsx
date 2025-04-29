import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AppState } from '../../../../../../../../../store/store';
import CreatePromo from './CreatePromo/CreatePromo';
import UpdatePromo from './UpdatePromo/UpdatePromo';
import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import {
  setPromoFormStatus,
  setSelectedPromo,
} from '../../../../../../../../../store/CMS/cmsSlice';

const PromoFormWrapper: React.FC = () => {
  const dispatch = useDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const promoFormStatus = cmsState.promoFormStatus;
  const selectedPromo = cmsState.selectedPromo;
  const [isDialogOpen, setDialogOpen] = useState(!!promoFormStatus);

  const handleDialogClose = () => {
    setDialogOpen(false);
    dispatch(setPromoFormStatus(null));
    dispatch(setSelectedPromo(null));
  };

  useEffect(() => {
    if (promoFormStatus) {
      setDialogOpen(true);
    }
  }, [promoFormStatus]);

  return (
    <Dialog
      open={isDialogOpen}
      onClose={handleDialogClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {promoFormStatus === 'create'
          ? 'Создать промо акцию'
          : 'Редактировать промо акцию'}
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
          {promoFormStatus === 'create' && (
            <CreatePromo handleDialogClose={handleDialogClose} />
          )}
          {promoFormStatus === 'update' && selectedPromo && (
            <UpdatePromo
              promoId={selectedPromo.id}
              handleDialogClose={handleDialogClose}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PromoFormWrapper;
