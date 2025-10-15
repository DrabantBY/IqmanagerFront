import type { AdminPostType } from '../../types';

import { memo } from 'react';

import {
  POST_TYPE_LIST,
  PAYMENT_TYPE_LIST,
  DELIVERY_TYPE_LIST,
} from '@common/enums';

import { CALENDAR_TYPE_LIST } from '@admin/const';
import { AdminDialog, AdminSelect, EditButton } from '@admin/ui';

import { usePostAdminEditState } from '../../hooks';
import { PostAdminTemplates } from './PostAdminTemplates';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

type PostAdminEditFormProps = {
  postId: number;
  action: (id: number, chunk: Partial<AdminPostType.Description>) => void;
};

export const PostAdminEditForm = memo(
  ({ postId, action }: PostAdminEditFormProps) => {
    const {
      formId,
      values,
      options,
      currentTemplateId,
      templates,
      changeCurrentTemplateId,
      submitForm,
      fetchPostOnClick,
    } = usePostAdminEditState(postId, action);

    return (
      <AdminDialog
        title="Редактировать объявление"
        openBtn={(openDialog) => (
          <EditButton
            onClick={() => {
              fetchPostOnClick();
              openDialog();
            }}
          />
        )}
      >
        {(closeDialog) =>
          values ? (
            <>
              <DialogContent>
                <Box
                  id={formId}
                  component="form"
                  onSubmit={(e) => {
                    submitForm(e);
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
                    name="id"
                    defaultValue={postId}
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
                    defaultValue={values.name}
                    fullWidth
                    size="small"
                    variant="outlined"
                  />

                  <TextField
                    type="text"
                    inputMode="text"
                    label="содержание"
                    name="title"
                    defaultValue={values.title}
                    fullWidth
                    size="small"
                    variant="outlined"
                    multiline
                    rows="16"
                  />
                  <Divider color="black" />
                  <Stack direction="row" spacing={1}>
                    <TextField
                      type="text"
                      inputMode="text"
                      label="страна"
                      name="country"
                      defaultValue={values.country}
                      size="small"
                      variant="outlined"
                    />

                    <TextField
                      type="text"
                      inputMode="text"
                      label="регион"
                      name="region"
                      defaultValue={values.region}
                      fullWidth
                      size="small"
                      variant="outlined"
                    />
                  </Stack>

                  <Stack direction="row" spacing={1}>
                    <TextField
                      type="text"
                      inputMode="text"
                      label="город"
                      name="city"
                      defaultValue={values.city}
                      size="small"
                      variant="outlined"
                    />

                    <TextField
                      type="text"
                      inputMode="text"
                      label="адрес"
                      name="address"
                      defaultValue={values.address}
                      fullWidth
                      size="small"
                      variant="outlined"
                    />
                  </Stack>
                  <Divider color="black" />
                  <Stack direction="row" spacing={1}>
                    <AdminSelect
                      label="тип объявления"
                      name="postType"
                      defaultValue={values.postType}
                      options={POST_TYPE_LIST}
                    />

                    <AdminSelect
                      label="тип календаря"
                      name="calendarType"
                      defaultValue={values.calendarType}
                      options={CALENDAR_TYPE_LIST}
                    />
                  </Stack>

                  <Divider color="black" />

                  <Stack direction="row" spacing={1}>
                    <AdminSelect
                      label="тип оплаты услуги"
                      name="paymentType"
                      defaultValue={values.paymentType}
                      options={PAYMENT_TYPE_LIST}
                    />

                    <TextField
                      type="text"
                      inputMode="text"
                      label="валюта"
                      name="currency"
                      defaultValue={values.currency}
                      size="small"
                      variant="outlined"
                      slotProps={{ input: { readOnly: true } }}
                    />

                    <TextField
                      type="number"
                      inputMode="numeric"
                      label="цена"
                      name="price"
                      defaultValue={values.price}
                      size="small"
                      variant="outlined"
                    />
                  </Stack>

                  <Divider color="black" />

                  <AdminSelect
                    label="тип оплаты доставки"
                    name="deliveryType"
                    defaultValue={values.deliveryType}
                    options={DELIVERY_TYPE_LIST}
                  />

                  <Stack direction="row" spacing={1}>
                    <TextField
                      type="number"
                      inputMode="numeric"
                      label="фиксированная цена"
                      name="priceForDeliveryFix"
                      defaultValue={values.priceForDeliveryFix}
                      size="small"
                      variant="outlined"
                      fullWidth
                    />

                    <TextField
                      type="number"
                      inputMode="numeric"
                      label="цена за километр"
                      name="priceForDeliveryKm"
                      defaultValue={values.priceForDeliveryKm}
                      size="small"
                      variant="outlined"
                      fullWidth
                    />
                  </Stack>
                  <Divider color="black" />
                  <PostAdminTemplates
                    value={currentTemplateId}
                    onChange={changeCurrentTemplateId}
                    subcategoryIds={values.subcategory}
                    options={options}
                    templates={templates}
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
                  редактировать
                </Button>
              </DialogActions>
            </>
          ) : null
        }
      </AdminDialog>
    );
  },
);
