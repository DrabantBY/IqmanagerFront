import type { FormEvent } from 'react';
import type { AdminPostType } from '../../types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import ButtonGroup from '@mui/material/ButtonGroup';
import BackspaceOutlinedIcon from '@mui/icons-material/BackspaceOutlined';
import AddCommentOutlinedIcon from '@mui/icons-material/AddCommentOutlined';
import DriveFileRenameOutlineOutlinedIcon from '@mui/icons-material/DriveFileRenameOutlineOutlined';

type PostAdminSideInfoItemProps = {
  postId: string | number;
  sideInfo?: AdminPostType.SideInfo;
  submitForm: (e: FormEvent<HTMLFormElement>, postId: string | number) => void;
  removeForm: (id: string | number) => void;
};

export const PostAdminSideInfoItem = ({
  postId,
  sideInfo,
  submitForm,
  removeForm,
}: PostAdminSideInfoItemProps) => {
  return (
    <Box
      component="form"
      onSubmit={(e) => {
        submitForm(e, postId);
      }}
      sx={{
        minInlineSize: '350px',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
        mt: 1,
      }}
    >
      {sideInfo ? (
        <TextField
          type="number"
          inputMode="numeric"
          label="id заметки"
          name="id"
          defaultValue={sideInfo.id}
          fullWidth
          size="small"
          variant="outlined"
          slotProps={{ input: { readOnly: true } }}
        />
      ) : null}

      <TextField
        type="text"
        inputMode="text"
        label="название"
        name="label"
        defaultValue={sideInfo?.label ?? ''}
        fullWidth
        size="small"
        variant="outlined"
        required
      />

      <TextField
        type="text"
        inputMode="text"
        label="содержание"
        name="value"
        defaultValue={sideInfo?.value ?? ''}
        fullWidth
        size="small"
        variant="outlined"
        required
        multiline
        rows="3"
      />

      <ButtonGroup size="small" sx={{ ml: 'auto' }}>
        {sideInfo ? (
          <Button
            type="button"
            color="error"
            variant="outlined"
            startIcon={<BackspaceOutlinedIcon />}
            onClick={() => removeForm(sideInfo.id)}
          >
            удалить
          </Button>
        ) : null}

        <Button
          type="submit"
          variant="contained"
          startIcon={
            sideInfo ? (
              <DriveFileRenameOutlineOutlinedIcon />
            ) : (
              <AddCommentOutlinedIcon />
            )
          }
        >
          {sideInfo ? 'изменить' : 'добавить'}
        </Button>
      </ButtonGroup>
    </Box>
  );
};
