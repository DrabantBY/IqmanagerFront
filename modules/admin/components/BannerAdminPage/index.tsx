import type { AdminBannerType } from './types';

import {
  AddButton,
  AdminTable,
  DeleteButton,
  EditButton,
  ImageButton,
} from '@admin/ui';

import { BANNER_HEADERS } from './const';
import { useBannerAdminState } from './hooks';
import { BannerAdminForm } from './components';

import Grid from '@mui/material/Grid';

export const BannerAdminPage = () => {
  const { state, insertRow, upsertRow, deleteRow, upsertImage, deleteImage } =
    useBannerAdminState();

  return (
    <>
      <BannerAdminForm
        title="Добавить баннер"
        submitLabel="Добавить"
        submitForm={insertRow}
      >
        {(openDialog) => <AddButton onClick={openDialog} />}
      </BannerAdminForm>

      {state.length > 0 ? (
        <AdminTable<AdminBannerType.Data>
          rows={BANNER_HEADERS}
          list={state}
          deleteImage={deleteImage}
        >
          {(banner) => (
            <>
              <Grid size={1}>
                <ImageButton id={banner.id} change={upsertImage} />
              </Grid>
              <Grid size={1}>
                <BannerAdminForm
                  title="Редактировать баннер"
                  submitLabel="Редактировать"
                  submitForm={(e) => upsertRow(e, banner.id)}
                  initialValues={banner}
                >
                  {(openDialog) => <EditButton onClick={openDialog} />}
                </BannerAdminForm>
              </Grid>
              <Grid size={1}>
                <DeleteButton id={banner.id} remove={deleteRow} />
              </Grid>
            </>
          )}
        </AdminTable>
      ) : null}
    </>
  );
};
