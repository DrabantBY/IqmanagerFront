import type { FormEvent } from 'react';
import type { AdminPostType } from '../../types';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import ButtonGroup from '@mui/material/ButtonGroup';
import BackspaceOutlinedIcon from '@mui/icons-material/BackspaceOutlined';
import DriveFileRenameOutlineOutlinedIcon from '@mui/icons-material/DriveFileRenameOutlineOutlined';

type PostAdminRateFormProps = {
  postId: string | number;
  rate: AdminPostType.Rate;
  submitForm: (e: FormEvent<HTMLFormElement>, postId: string | number) => void;
};

export const PostAdminRateForm = ({
  postId,
  rate,
  submitForm,
}: PostAdminRateFormProps) => {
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
      <TextField
        type="number"
        inputMode="numeric"
        label="id тарифа"
        name="id"
        defaultValue={rate.id}
        fullWidth
        size="small"
        variant="outlined"
        slotProps={{ input: { readOnly: true } }}
      />

      <TextField
        type="text"
        inputMode="text"
        label="название"
        name="name"
        defaultValue={rate.name}
        fullWidth
        size="small"
        variant="outlined"
        required
      />

      <TextField
        type="name"
        inputMode="numeric"
        label="цена"
        name="price"
        defaultValue={rate.price}
        fullWidth
        size="small"
        variant="outlined"
        required
      />

      <ButtonGroup size="small" sx={{ ml: 'auto' }}>
        <Button
          type="button"
          color="error"
          variant="outlined"
          startIcon={<BackspaceOutlinedIcon />}
          // onClick={() => removeForm(sideInfo.id)}
        >
          удалить
        </Button>

        <Button
          type="submit"
          variant="contained"
          startIcon={<DriveFileRenameOutlineOutlinedIcon />}
        >
          изменить
        </Button>
      </ButtonGroup>
    </Box>
  );
};
