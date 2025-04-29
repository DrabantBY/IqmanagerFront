import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AppState } from '../../../../../../../../../store/store';
import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import {
  setBannerFormStatus,
  setSelectedPromo,
} from '../../../../../../../../../store/CMS/cmsSlice';
import UpdateBanner from './UpdateBanner/UpdateBanner';
import CreateBanner from './CreateBanner/CreateBanner';

const BannersWrapper: React.FC = () => {
  const dispatch = useDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const bannerFormStatus = cmsState.bannerFormStatus;
  const selectedBanner = cmsState.selectedBanner;
  const [isDialogOpen, setDialogOpen] = useState(!!bannerFormStatus);

  const handleDialogClose = () => {
    setDialogOpen(false);
    dispatch(setBannerFormStatus(null));
    dispatch(setSelectedPromo(null));
  };

  useEffect(() => {
    if (bannerFormStatus) {
      setDialogOpen(true);
    }
  }, [bannerFormStatus]);

  return (
    <Dialog
      open={isDialogOpen}
      onClose={handleDialogClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {bannerFormStatus === 'create'
          ? 'Создать баннер'
          : 'Редактировать баннер'}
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
        <div>
          {bannerFormStatus === 'create' && (
            <CreateBanner handleDialogClose={handleDialogClose} />
          )}
          {bannerFormStatus === 'update' && selectedBanner && (
            <UpdateBanner
              bannerId={selectedBanner.id}
              handleDialogClose={handleDialogClose}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BannersWrapper;
