import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import {
  useGetSeoPostByIdQuery,
  useUpdateSeoPostMutation,
} from '../../api/SEOTableApi';
import { addNotification } from '../../../../../../../../store/Notifications/notificationsSlice';
import {
  setSelectedSEOPost,
  setSEOFormStatus,
} from '../../../../../../../../store/CMS/cmsSlice';
import FormicTextField from '../../../../../Shared/Formic/FormicTextField';
import { LoaderSmall } from '../../../../../../../UI/Loaders/LoaderSmall';
import { useAppDispatch } from '../../../../../../../../store/store';

interface UpdateSEOPostProps {
  id: number;
  handleDialogClose: () => void;
}

const validationSchema = Yup.object({
  link: Yup.string(),
  description: Yup.string(),
  turbo: Yup.string(),
  uploadMode: Yup.string(),
  uploadStatus: Yup.string(),
});

function UpdateSEOPost({ id, handleDialogClose }: UpdateSEOPostProps) {
  const dispatch = useAppDispatch();
  const {
    data: seoPost,
    isLoading,
    refetch: refetchSeoPost,
  } = useGetSeoPostByIdQuery(id);
  const [updateSeoPost] = useUpdateSeoPostMutation();

  const handleSubmitForm = async (values, { resetForm }) => {
    try {
      const { link, description, turbo, uploadMode, uploadStatus } = values;

      await updateSeoPost({
        id,
        seoPostUpdateDTO: {
          link,
          description,
          turbo,
          uploadMode,
          uploadStatus,
        },
      }).unwrap();
      dispatch(
        addNotification({
          message: 'SEO-пост успешно изменен',
          styles: 'SUCCESS',
        }),
      );

      refetchSeoPost();
      dispatch(setSEOFormStatus(null));
      dispatch(setSelectedSEOPost(null));
      handleDialogClose();
      resetForm();
    } catch (err) {
      if (err.data === 'Successfully') {
        dispatch(
          addNotification({
            message: 'SEO-пост успешно изменен',
            styles: 'SUCCESS',
          }),
        );
        refetchSeoPost();
        dispatch(setSEOFormStatus(null));
        dispatch(setSelectedSEOPost(null));
        handleDialogClose();
        resetForm();
      } else {
        dispatch(
          addNotification({
            message: 'Ошибка изменения SEO-поста',
            styles: 'ERROR',
          }),
        );
      }
    }
  };

  const initialValues = {
    link: seoPost?.link || '',
    description: seoPost?.description || '',
    turbo: seoPost?.turbo || '',
    uploadMode: seoPost?.uploadMode || '',
    uploadStatus: seoPost?.uploadStatus || '',
  };

  return (
    <>
      {isLoading ? (
        <LoaderSmall />
      ) : (
        <article className="bg-white rounded-sm p-5">
          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmitForm}
          >
            {({ handleSubmit }) => (
              <Form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <Grid container spacing={2}>
                  <Grid size={12}>
                    <Typography>Информация о SEO-посте</Typography>
                  </Grid>

                  <Grid size={12}>
                    <FormicTextField name="link" label="Ссылка" />
                  </Grid>

                  <Grid size={12}>
                    <FormicTextField name="description" label="Описание" />
                  </Grid>

                  <Grid size={12}>
                    <FormicTextField name="turbo" label="Турбо" />
                  </Grid>

                  <Grid size={12}>
                    <FormicTextField name="uploadMode" label="Режим загрузки" />
                  </Grid>

                  <Grid size={12}>
                    <FormicTextField
                      name="uploadStatus"
                      label="Статус загрузки"
                    />
                  </Grid>

                  <Grid size={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      className="bg-slate-600"
                    >
                      Сохранить
                    </Button>
                  </Grid>
                </Grid>
              </Form>
            )}
          </Formik>
        </article>
      )}
    </>
  );
}

export default UpdateSEOPost;
