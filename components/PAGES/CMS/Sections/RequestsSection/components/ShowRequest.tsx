import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
  Tooltip,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { AppState, useAppDispatch } from '../../../../../../store/store';
import {
  useGetAdminsToControlRequestQuery,
  useLazyGetRequestByIdQuery,
} from '../api/requestsApi';
import { setOpenRequestId } from '../../../../../../store/CMS/cmsSlice';
import { LoaderMain } from '../../../../../UI/Loaders/LoaderMain';
import Download from '@mui/icons-material/Download';
import { ADMIN_SERVER_BASE } from '../../../../../../consts/url';
import { addNotification } from '../../../../../../store/Notifications/notificationsSlice';

const ShowRequest = () => {
  const dispatch = useAppDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const openRequestId = cmsState.openRequestId;
  const [getRequestById, { data, isLoading, error }] =
    useLazyGetRequestByIdQuery();
  const { data: admins } = useGetAdminsToControlRequestQuery();
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [isImageDialogOpen, setImageDialogOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleDialogClose = () => {
    setDialogOpen(false);
    dispatch(setOpenRequestId(null));
  };

  const handleImageClick = (image: string) => {
    setSelectedImage(image);
    setImageDialogOpen(true);
  };

  const handleImageDialogClose = () => {
    setImageDialogOpen(false);
    setSelectedImage(null);
  };

  const handleDownloadFile = useCallback(async () => {
    if (!data) return;
    try {
      const response = await fetch(
        `${ADMIN_SERVER_BASE}/api/downloadPdf?key=${data.file}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/pdf',
          },
          credentials: 'include',
        },
      );

      const res = await response.blob();
      if (res) {
        const url = window.URL.createObjectURL(res);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `file_to_request_${data.id}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);

        setTimeout(() => {
          window.URL.revokeObjectURL(url);
        }, 100);
      } else {
        throw new Error('Invalid response data');
      }
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Ошибка загрузки файла',
          styles: 'ERROR',
        }),
      );
    }
  }, [data, dispatch]);

  useEffect(() => {
    if (openRequestId) {
      setDialogOpen(true);
      getRequestById(openRequestId);
    } else {
      setDialogOpen(false);
    }
  }, [openRequestId, getRequestById]);

  return (
    <Dialog
      open={isDialogOpen}
      onClose={handleDialogClose}
      fullWidth
      maxWidth="lg"
    >
      <DialogTitle>
        {'Обращение'}
        <IconButton
          aria-label="close"
          onClick={handleDialogClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <div className="promo-form-wrapper">
          {isLoading && <LoaderMain />}
          {error && <p>Ошибка: {(error as Error).message}</p>}
          {data && (
            <Card sx={{ minWidth: 700, padding: 5 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Данные заявки
                </Typography>
                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    {data.id && (
                      <Typography variant="body1">
                        <strong>ID:</strong> {data.id}
                      </Typography>
                    )}
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    {data.name && (
                      <Typography variant="body1">
                        <strong>Имя:</strong> {data.name}
                      </Typography>
                    )}
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    {data.phone && (
                      <Typography variant="body1">
                        <strong>Телефон:</strong> {data.phone}
                      </Typography>
                    )}
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    {data.control && (
                      <Typography variant="body1">
                        <strong>В работе у:</strong>{' '}
                        {(() => {
                          const selectedAdmin = admins?.find(
                            (admin) => admin.id === data.control,
                          );
                          return selectedAdmin
                            ? `№ ${selectedAdmin.id} ${selectedAdmin.name ?? ''} ${selectedAdmin.lastName ?? ''}`
                            : 'Администратор не найден';
                        })()}
                      </Typography>
                    )}
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    {data.dateOrder && (
                      <Typography variant="body1">
                        <strong>Дата обращения:</strong>{' '}
                        {new Date(data.dateOrder).toLocaleString() ?? ''}
                      </Typography>
                    )}
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                <Grid container spacing={1}>
                  <Grid size={12}>
                        <Typography
                          variant="body1"
                          sx={{
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word',
                            mt: 2,
                          }}
                        >
                          <strong>Комментарий администратора:</strong> {data.commentFromAdmin ?? 'Отсутствует'}
                        </Typography>
                  </Grid>

                  <Grid size={12}>
                    {data.comment && (
                      <Typography
                        variant="body1"
                        sx={{
                          whiteSpace: 'pre-wrap',
                          wordBreak: 'break-word',
                          mt: 2,
                        }}
                      >
                        <strong>Текст обращения:</strong> {data.comment}
                      </Typography>
                    )}
                  </Grid>

                  {data.image && (
                    <Grid size={12}>
                      <Typography variant="body1">
                        <strong>Изображение:</strong>
                      </Typography>
                      <img
                        src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${data.image}`}
                        alt="Image"
                        className="rounded-md w-[300px] mt-5"
                        onClick={() =>
                          handleImageClick(
                            `${ADMIN_SERVER_BASE}/api/downloadImage?key=${data.image}`,
                          )
                        }
                      />
                    </Grid>
                  )}
                  {data.file && (
                    <Grid size={12}>
                      <Typography variant="body1">
                        <strong>Файл:</strong>
                      </Typography>
                      <Tooltip title="Скачать файл">
                        <IconButton
                          aria-label="download"
                          onClick={handleDownloadFile}
                          size="small"
                        >
                          <Download />
                        </IconButton>
                      </Tooltip>
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
      <Dialog
        open={isImageDialogOpen}
        onClose={handleImageDialogClose}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {'Изображение'}
          <IconButton
            aria-label="close"
            onClick={handleImageDialogClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {selectedImage && (
            <img
              src={selectedImage}
              alt={'Увеличенное изображение'}
              className="rounded-md w-[700px]"
            />
          )}
        </DialogContent>
      </Dialog>
    </Dialog>
  );
};

export default ShowRequest;
