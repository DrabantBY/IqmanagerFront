import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setPostOnModerationStatus,
  setSelectedPostOnModeration,
} from '../../../../../../../../store/CMS/cmsSlice';
import { AppState } from '../../../../../../../../store/store';
import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useGetAllModerationPostsQuery } from '../api/ModerationPostsTableApi';
import PostEditForm from './PostForm/PostEditForm';

interface Props {
  page: number;
  size: number;
}

function UpdatePostStatusForm({ page, size }: Props) {
  const dispatch = useDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const postOnModerationStatus = cmsState.postOnModerationStatus;
  const selectedPost = cmsState.selectedPostOnModeration;

  const { refetch } = useGetAllModerationPostsQuery({
    page,
    size,
  });

  const [isDialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    if (postOnModerationStatus === 'update') {
      setDialogOpen(true);
    } else {
      setDialogOpen(false); 
    }
  }, [postOnModerationStatus]);
  

  const handleDialogClose = () => {
    setDialogOpen(false);
    dispatch(setPostOnModerationStatus(null));
    dispatch(setSelectedPostOnModeration(null));
  };

  return (
    <Dialog
      open={isDialogOpen}
      onClose={handleDialogClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        Изменить пост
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
        {selectedPost && (
          <PostEditForm
            postId={selectedPost.id}
            hasContract={selectedPost.hasContract}
            template={selectedPost.category}
            refetch={refetch}
            handleDialogClose={handleDialogClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

export default UpdatePostStatusForm;
