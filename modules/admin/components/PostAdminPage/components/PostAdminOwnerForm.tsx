import type { FormEvent } from 'react';

import { useId, memo } from 'react';

import { AdminDialog } from '@admin/ui';

import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import TextField from '@mui/material/TextField';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';

type PostAdminOwnerFormProps = {
  postId: string | number;
  performer: string;
  action: (e: FormEvent<HTMLFormElement>, id: string | number) => void;
};

export const PostAdminOwnerForm = memo(
  ({ postId, performer, action }: PostAdminOwnerFormProps) => {
    const formId = useId();

    return (
      <AdminDialog
        title="Изменить исполнителя"
        openBtn={(openDialog) => (
          <Tooltip title="выбор исполнителя" placement="left" arrow>
            <Fab size="small" color="primary" onClick={openDialog}>
              <PersonOutlineOutlinedIcon />
            </Fab>
          </Tooltip>
        )}
      >
        {(closeDialog) => (
          <>
            <DialogContent>
              <Box
                id={formId}
                component="form"
                onSubmit={(e) => {
                  action(e, postId);
                  closeDialog();
                }}
                sx={{
                  minInlineSize: '350px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                  mt: 1,
                }}
              >
                <TextField
                  type="number"
                  inputMode="numeric"
                  label="postId"
                  name="postId"
                  defaultValue={postId}
                  fullWidth
                  size="small"
                  variant="outlined"
                  slotProps={{ input: { readOnly: true } }}
                />

                <TextField
                  type="text"
                  inputMode="text"
                  label="исполнитель"
                  name="owner"
                  defaultValue={performer}
                  fullWidth
                  size="small"
                  variant="outlined"
                  slotProps={{ input: { readOnly: true } }}
                />

                <TextField
                  type="number"
                  inputMode="numeric"
                  label="id исполнителя"
                  name="ownerId"
                  fullWidth
                  size="small"
                  variant="outlined"
                  required
                />
              </Box>
            </DialogContent>
            <Divider />
            <DialogActions>
              <Button
                type="submit"
                variant="contained"
                size="small"
                form={formId}
              >
                изменить
              </Button>
            </DialogActions>
          </>
        )}
      </AdminDialog>
    );
  },
);
