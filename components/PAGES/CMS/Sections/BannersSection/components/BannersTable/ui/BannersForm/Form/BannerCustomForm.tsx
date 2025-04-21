import React from 'react';
import * as Yup from 'yup';
import { Field, Form, Formik, FormikValues } from 'formik';
import {
  Box,
  Button,
  Grid,
  Typography,
  Tooltip,
  IconButton,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import RestoreIcon from '@mui/icons-material/Restore';
import { useSelector } from 'react-redux';
import FormicInputImage from '../../../../../../../Shared/Formic/FormicInputImage';
import FormicTextField from '../../../../../../../Shared/Formic/FormicTextField';
import { AppState } from '../../../../../../../../../../store/store';
import { ADMIN_SERVER_BASE } from '../../../../../../../../../../consts/url';

const BannerSchema = Yup.object().shape({
  bannerVisible: Yup.boolean(),
  linkAddress: Yup.string().nullable(),
  linkInscription: Yup.string().nullable(),
  linkPresence: Yup.boolean(),
  serialNumber: Yup.number(),
  title: Yup.string(),
});

interface BannerFormProps {
  initialValues: FormikValues;
  onSubmit: (values: FormikValues) => void;
  setDeletedImage?: (id: number) => void;
  deletedImage?: number | null;
}

const BannerCustomForm: React.FC<BannerFormProps> = ({
  initialValues,
  onSubmit,
  deletedImage,
  setDeletedImage,
}) => {
  const cmsState = useSelector((state: AppState) => state.CMS);
  const bannerFormStatus = cmsState.bannerFormStatus;

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={BannerSchema}
      onSubmit={onSubmit}
    >
      {({ handleSubmit, values }) => (
        <Form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Typography>Информация о баннере</Typography>
            </Grid>

            <Grid item xs={12}>
              <FormicTextField name="title" label="Текст" multiline />
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Field
                    as={Checkbox}
                    name="linkPresence"
                    color="primary"
                    type="checkbox"
                    checked={values.linkPresence}
                  />
                }
                label="Есть ссылка"
              />
            </Grid>

            <Grid item xs={12}>
              <FormicTextField name="linkAddress" label="Адрес ссылки" />
            </Grid>

            <Grid item xs={12}>
              <FormicTextField
                name="linkInscription"
                label="Надпись на ссылке"
              />
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Field
                    as={Checkbox}
                    name="bannerVisible"
                    color="primary"
                    type="checkbox"
                    checked={values.bannerVisible}
                  />
                }
                label="Баннер видим"
              />
            </Grid>

            <Grid item xs={12}>
              <FormicTextField name="serialNumber" label="Порядковый номер" />
            </Grid>

            <Grid item xs={12}>
              <Typography>Изображение</Typography>
            </Grid>

            {bannerFormStatus === 'update' &&
              initialValues &&
              initialValues.bannerBackgroundImage && (
                <Grid item xs={12}>
                  <Box mt={2} display="flex" gap={2}>
                    <Box
                      key={initialValues.bannerBackgroundImage}
                      position="relative"
                      style={{
                        filter: deletedImage ? 'grayscale(100%)' : 'none',
                      }}
                    >
                      <img
                        src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${initialValues.bannerBackgroundImage}`}
                        alt={`preview-${initialValues.bannerBackgroundImage}`}
                        className="rounded-lg w-[300px]"
                      />
                      {!deletedImage ? (
                        <Tooltip title="Удалить изображение">
                          <IconButton
                            size="small"
                            onClick={() => setDeletedImage(initialValues.id)}
                            style={{
                              position: 'absolute',
                              top: 0,
                              right: 0,
                              backgroundColor: 'rgba(255, 255, 255, 0.8)',
                            }}
                          >
                            <CloseIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      ) : (
                        <Tooltip title="Восстановить изображение">
                          <IconButton
                            size="small"
                            onClick={() => setDeletedImage(null)}
                            style={{
                              position: 'absolute',
                              top: 0,
                              right: 0,
                              backgroundColor: 'rgba(255, 255, 255, 0.8)',
                            }}
                          >
                            <RestoreIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </Box>
                  </Box>
                </Grid>
              )}

            <Grid
              container
              justifyContent="center"
              alignItems="center"
              sx={{ mt: 2 }}
            >
              <FormicInputImage
                name="bannerBackgroundImage"
                label="Выбрать изображение"
                description="Выберите одно изображение (не более 10Mb)"
                multiple={false}
              />
            </Grid>

            <Grid
              container
              justifyContent="center"
              alignItems="center"
              marginTop={5}
            >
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
  );
};

export default BannerCustomForm;
