import { useBannerAdminState } from './useBannersAdminState';
import {
  AddButton,
  AdminDialog,
  AdminTable,
  DeleteButton,
  EditButton,
  ImageButton,
} from '@admin/ui';

import { transformTableRowData } from '@admin/utils';
import { BANNER_COLS_DICTIONARY } from './bannerCols';
import { BannerAdminForm } from './BannerAdminForm';

export const BannerAdminSection = () => {
  const { state, addRow, upsertRow, deleteRow, changeImage, deleteImage } =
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
            submitForm={addRow}
            closeDialog={closeDialog}
          />
        )}
      </AdminDialog>

      {state.length > 0 ? (
        <AdminTable
          headers={Object.values(BANNER_COLS_DICTIONARY)}
          rows={transformTableRowData(state, BANNER_COLS_DICTIONARY)}
          deleteImage={deleteImage}
        >
          {(id: string | number) => {
            return (
              <>
                <ImageButton
                  onChange={(e) => {
                    changeImage(e, id);
                  }}
                />

                <AdminDialog
                  title="Редактировать баннер"
                  openBtn={(openDialog) => <EditButton onClick={openDialog} />}
                >
                  {(closeDialog) => (
                    <BannerAdminForm
                      submitLabel="Редактировать"
                      submitForm={(e) => {
                        upsertRow(e, id);
                      }}
                      closeDialog={closeDialog}
                      initialValues={state.find((item) => item.id === id)}
                    />
                  )}
                </AdminDialog>

                <DeleteButton
                  onClick={() => {
                    deleteRow(id);
                  }}
                />
              </>
            );
          }}
        </AdminTable>
      ) : null}
    </>
  );
};
