import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { AppState, useAppDispatch } from '../../../../../../../../store/store';
import UpdateSEOPost from './UpdateSEOPost';
import CreateSEOPost from './CreateSEOPost';
import {
  setSelectedSEOPost,
  setSEOFormStatus,
} from '../../../../../../../../store/CMS/cmsSlice';

interface Props {
  refetch: () => void;
}

const PostWrapper = ({ refetch }: Props) => {
  const dispatch = useAppDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const SEOFormStatus = cmsState.SEOFormStatus;
  const selectedSEOPost = cmsState.selectedSEOPost;
  const [isDialogOpen, setDialogOpen] = useState(!!SEOFormStatus);

  const handleDialogClose = () => {
    refetch();
    setDialogOpen(false);
    dispatch(setSEOFormStatus(null));
    dispatch(setSelectedSEOPost(null));
  };

  useEffect(() => {
    if (SEOFormStatus) {
      setDialogOpen(true);
    }
  }, [SEOFormStatus]);

  return (
    <Dialog
      open={isDialogOpen}
      onClose={handleDialogClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {SEOFormStatus === 'create'
          ? 'Создать SEO Объявление'
          : 'Редактировать SEO Объявление'}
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
        <div className="seo-form-wrapper">
          {SEOFormStatus === 'create' && (
            <CreateSEOPost handleDialogClose={handleDialogClose} />
          )}
          {SEOFormStatus === 'update' && selectedSEOPost && (
            <UpdateSEOPost
              id={selectedSEOPost.id}
              handleDialogClose={handleDialogClose}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PostWrapper;
