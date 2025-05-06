import React from 'react';
import * as Yup from 'yup';
import { Form, Formik, FormikValues } from 'formik';
import {
  Box,
  Button,
  Grid,
  Typography,
  Tooltip,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import RestoreIcon from '@mui/icons-material/Restore';
import FormicTextField from '../../../../../../Shared/Formic/FormicTextField';
import FormikSelectField from '../../../../../../Shared/Formic/FormikSelectField';
import FormicDatePicker from '../../../../../../Shared/Formic/FormicDatePicker';
import FormicInputImage from '../../../../../../Shared/Formic/FormicInputImage';
import FormicInputTextFile from '../../../../../../Shared/Formic/FormicInputTextFile';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../../../../../../store/store';
import { ADMIN_SERVER_BASE } from '../../../../../../../../../consts/url';

const PromoSchema = Yup.object().shape({
  name: Yup.string().required('Обязательное поле'),
  status: Yup.string().required('Обязательное поле'),
  date: Yup.string().required('Обязательное поле'),
});

interface PromoFormProps {
  initialValues: FormikValues;
  onSubmit: (values: FormikValues) => void;
  refetch?: () => void;
  deletedImages?: number[];
  deletedRules?: number | null;
  onDeleteImage?: (id: number) => void;
  onDeleteRules?: (id: number) => void;
  onRestoreImage?: (id: number) => void;
  onRestoreRules?: () => void;
}

const PromoForm: React.FC<PromoFormProps> = ({
  initialValues,
  onSubmit,
  deletedImages = [],
  deletedRules,
  onDeleteImage,
  onDeleteRules,
  onRestoreImage,
  onRestoreRules,
}) => {
  const cmsState = useSelector((state: AppState) => state.CMS);
  const promoFormStatus = cmsState.promoFormStatus;

  const statusOptions = [
    { value: 'ACTIVE', label: 'Активный' },
    { value: 'INACTIVE', label: 'Неактивный' },
    { value: 'IN_WORK', label: 'В работе' },
    { value: 'COMPLETED', label: 'Завершено' },
  ];

  // const handleDownloadClick = useCallback(async () => {
  //   try {
  //     const response = await fetch(`${ADMIN_SERVER_BASE}/api/downloadPdf?key=${initialValues.rules}`, {
  //       method: 'GET',
  //       headers: {
  //         'Content-Type': 'application/pdf',
  //       },
  //       credentials: 'include',
  //     });

  //     const res = await response.blob();
  //     if (res) {
  //       const url = window.URL.createObjectURL(res);
  //       const link = document.createElement('a');
  //       link.href = url;
  //       link.setAttribute('download', `rules_to_promo${initialValues.id}.pdf`);
  //       document.body.appendChild(link);
  //       link.click();
  //       link.parentNode?.removeChild(link);

  //       setTimeout(() => {
  //         window.URL.revokeObjectURL(url);
  //       }, 100);
  //     } else {
  //       throw new Error('Invalid response data');
  //     }
  //   } catch (e) {
  //     dispatch(
  //       addNotification({
  //         message: 'Ошибка загрузки правил акции',
  //         styles: 'ERROR',
  //       })
  //     );
  //   }
  // }, [initialValues, dispatch]);

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={PromoSchema}
      onSubmit={onSubmit}
    >
      {({ handleSubmit }) => (
        <Form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <Grid container spacing={2}>
            <Grid size={12}>
              <Typography>Информация об акции</Typography>
            </Grid>

            <Grid size={12}>
              <FormicTextField name="name" label="Название акции" />
            </Grid>

            <Grid size={12}>
              <FormikSelectField
                name="status"
                label="Статус"
                options={statusOptions}
              />
            </Grid>

            <Grid size={12}>
              <FormicDatePicker name="date" label="Дата проведения" />
            </Grid>

            <Grid size={12}>
              <Typography>Изображения</Typography>
            </Grid>

            {promoFormStatus === 'update' &&
              initialValues &&
              initialValues.imagesSet.length > 0 && (
                <Grid size={12}>
                  <Grid container spacing={2}>
                    {initialValues.imagesSet.map((image) => (
                      <Grid size={{ xs: 12, sm: 6 }} key={image.id}>
                        <Box
                          key={image.id}
                          position="relative"
                          style={{
                            filter: deletedImages.includes(image.id)
                              ? 'grayscale(100%)'
                              : 'none',
                          }}
                        >
                          <img
                            src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${image.path}`}
                            alt={`preview-${image.id}`}
                            className="rounded-md w-[300px]"
                          />
                          {!deletedImages.includes(image.id) ? (
                            <Tooltip title="Удалить изображение">
                              <IconButton
                                size="small"
                                onClick={() => onDeleteImage?.(image.id)}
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
                                onClick={() => onRestoreImage?.(image.id)}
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
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              )}

            <Grid size={12} alignItems={'center'} justifyContent="center">
              <FormicInputImage name="imagesSet" />
            </Grid>

            <Grid size={12}>
              <Typography>Правила</Typography>
            </Grid>

            {promoFormStatus === 'update' &&
              initialValues &&
              initialValues.rules && (
                <Grid size={12}>
                  <Box
                    display="flex"
                    alignItems="center"
                    style={{
                      backgroundColor: deletedRules ? 'gray' : 'white',
                    }}
                  >
                    <a
                      href={initialValues.rules}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {initialValues.rules.split('/').pop()}
                    </a>
                    {!deletedRules ? (
                      <Tooltip title="Удалить правила">
                        <IconButton
                          size="small"
                          onClick={() => onDeleteRules?.(initialValues.id)}
                        >
                          <CloseIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    ) : (
                      <Tooltip title="Восстановить правила">
                        <IconButton size="small" onClick={onRestoreRules}>
                          <RestoreIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}

                    {/* <Tooltip title="Скачать файл">
                    <IconButton aria-label="download" onClick={handleDownloadClick} size="small">
                      <Download />
                    </IconButton>
                  </Tooltip> */}
                  </Box>
                </Grid>
              )}

            <Grid size={12} alignItems={'center'} justifyContent="center">
              <FormicInputTextFile name="rules" />
            </Grid>
          </Grid>

          <Button type="submit" variant="contained" className="bg-slate-600">
            Сохранить
          </Button>
        </Form>
      )}
    </Formik>
  );
};

export default PromoForm;
