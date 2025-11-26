import type { AdminProjectType } from './types';
import { AddButton, AdminTable, DeleteButton, EditButton } from '@admin/ui';

import { PROJECT_HEADERS } from './const';
import { ProjectAdminForm, ProjectAdminImgList } from './components';
import { useProjectAdminState } from './hooks';

import Grid from '@mui/material/Grid';

export const ProjectAdminPage = () => {
  const {
    state,
    insertRow,
    deleteRow,
    upsertRow,
    deleteMainImage,
    deleteOtherImage,
  } = useProjectAdminState();
  useProjectAdminState();

  return (
    <>
      <ProjectAdminForm
        title="Добавить проект"
        submitLabel="Добавить"
        submitForm={insertRow}
      >
        {(openDialog) => <AddButton onClick={openDialog} />}
      </ProjectAdminForm>

      {state.length > 0 ? (
        <AdminTable<AdminProjectType.Data>
          rows={PROJECT_HEADERS}
          list={state}
          deleteImage={deleteMainImage}
        >
          {(project) => (
            <>
              <Grid size={1}>
                <ProjectAdminForm
                  title="Редактировать проект"
                  submitLabel="Редактировать"
                  submitForm={(e) => upsertRow(e, project.id)}
                  initialValues={project}
                >
                  {(openDialog) => <EditButton onClick={openDialog} />}
                </ProjectAdminForm>
              </Grid>
              <Grid size={1}>
                <ProjectAdminImgList
                  projectId={project.id}
                  list={project.photos}
                  remove={deleteOtherImage}
                />
              </Grid>
              <Grid size={1}>
                <DeleteButton id={project.id} remove={deleteRow} />
              </Grid>
            </>
          )}
        </AdminTable>
      ) : null}
    </>
  );
};
