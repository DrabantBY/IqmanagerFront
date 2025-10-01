import type { FormEvent } from 'react';
import type { AdminPostType } from '../../types';

import { AdminSelect } from '@admin/ui';

import { EXTRA_TYPE_LIST } from '../../const';
import { PostAdminRateForm } from './PostAdminRateForm';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import ButtonGroup from '@mui/material/ButtonGroup';
import BackspaceOutlinedIcon from '@mui/icons-material/BackspaceOutlined';
import DriveFileRenameOutlineOutlinedIcon from '@mui/icons-material/DriveFileRenameOutlineOutlined';

type PostAdminExtraItemProps = {
  postId: string | number;
  extraItem: AdminPostType.Extra;
  submitExtraForm: (
    e: FormEvent<HTMLFormElement>,
    postId: string | number,
  ) => void;
  submitRateForm: (
    e: FormEvent<HTMLFormElement>,
    postId: string | number,
  ) => void;
};

export const PostAdminExtraItem = ({
  postId,
  extraItem,
  submitExtraForm,
  submitRateForm,
}: PostAdminExtraItemProps) => {
  return (
    <>
      <Divider />
      <Box
        component="form"
        onSubmit={(e) => {
          submitExtraForm(e, postId);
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
          label="id extra"
          name="id"
          defaultValue={extraItem.id}
          fullWidth
          size="small"
          variant="outlined"
          slotProps={{ input: { readOnly: true } }}
        />

        <TextField
          type="text"
          inputMode="text"
          label="название"
          name="title"
          defaultValue={extraItem.title}
          fullWidth
          size="small"
          variant="outlined"
          required
        />

        <AdminSelect
          label="тип extra"
          name="type"
          defaultValue={extraItem.type}
          options={EXTRA_TYPE_LIST}
        />

        <ButtonGroup size="small" sx={{ ml: 'auto' }}>
          <Button
            type="button"
            color="error"
            variant="outlined"
            startIcon={<BackspaceOutlinedIcon />}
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

      {extraItem.ratesAndServices.map((item) => (
        <PostAdminRateForm
          key={item.id}
          postId={item.id}
          rate={item}
          submitForm={submitRateForm}
        />
      ))}
    </>
  );
};
