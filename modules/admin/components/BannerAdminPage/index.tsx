import type { AdminBannerType } from './types';

import {
  AddButton,
  AdminDialog,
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
      <AdminDialog
        title="Добавить баннер"
        openBtn={(openDialog) => <AddButton onClick={openDialog} />}
      >
        {(closeDialog) => (
          <BannerAdminForm
            submitLabel="Добавить"
            submitForm={insertRow}
            closeDialog={closeDialog}
          />
        )}
      </AdminDialog>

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
                <AdminDialog
                  title="Редактировать баннер"
                  openBtn={(openDialog) => <EditButton onClick={openDialog} />}
                >
                  {(closeDialog) => (
                    <BannerAdminForm
                      submitLabel="Редактировать"
                      submitForm={(e) => upsertRow(e, banner.id)}
                      closeDialog={closeDialog}
                      initialValues={banner}
                    />
                  )}
                </AdminDialog>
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
