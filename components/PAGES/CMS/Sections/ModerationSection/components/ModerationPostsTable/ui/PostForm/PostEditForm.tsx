import React, { useMemo, useState, useCallback } from 'react';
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
  CircularProgress,
} from '@mui/material';
import RestoreIcon from '@mui/icons-material/Restore';
import CloseIcon from '@mui/icons-material/Close';
import { useSelector } from 'react-redux';

import FormicInputImage from '../../../../../../Shared/Formic/FormicInputImage';
import FormicTextField from '../../../../../../Shared/Formic/FormicTextField';
import {
  useAddImageToSetMutation,
  useEditPostMutation,
  useGetPostToUpdateQuery,
  useLazyUpdatePostStatusQuery,
  useAddVideoToSetMutation,
  useGetTemplatesListQuery,
  useUpdateMainImageMutation,
  useAddPdfToSetMutation,
  useDeletePdfFromSetMutation,
  useUpdateConditionsMutation,
  useGetPostTypesQuery,
  useGetDeliveryTypeQuery,
  useGetPaymentTypeQuery,
  useDeleteMainImageMutation,
  useUpdateExtraMutation,
  useUpdateRatesMutation,
  useDeleteRatesMutation,
  useAddImagesToRatesAndServiceMutation,
  useGetSubcategoriesQuery,
  useUpdateCategoryToPostMutation,
  useDeleteRatesImageMutation,
  useLazySwitchPostLowPriceStatusQuery,
  useLazySwitchPostStarStatusQuery,
} from '../../api/ModerationPostsTableApi';
import { LoaderMain } from '../../../../../../../../UI/Loaders/LoaderMain';
import {
  extraTypeOptions,
  PostConditions,
  RateUpdate,
  StatusEnum,
} from '../../model/types';
import {
  AppState,
  useAppDispatch,
} from '../../../../../../../../../store/store';
import { setIsPostStatusUpdatedWithFiltersApplied } from '../../../../../../../../../store/CMS/cmsSlice';
import FormikSelectField from '../../../../../../Shared/Formic/FormikSelectField';
import { ADMIN_SERVER_BASE } from '../../../../../../../../../consts/url';
import WarningIcon from '@mui/icons-material/Warning';
import FormicInputTextFile from '../../../../../../Shared/Formic/FormicInputTextFile';
import Download from '@mui/icons-material/Download';
import FormicNumberField from '../../../../../../Shared/Formic/FormicNumberField';
import {
  ExtraType,
  ExtraTypesEnum,
} from '../../../../../../../../../store/Posts/postByIdSlice';
import { CalendarType } from '../../../../../../../../NewPostForm/model/types/post';
import SubcategoryComponentAdmin from './components/SubcategoryComponentAdmin';
import { ModerationAdminService } from '@admin/services';
import { useShowAlert } from '@common/hooks';

const PostSchema = Yup.object().shape({
  id: Yup.number().required('ID поста обязателен'),
  name: Yup.string().required('Название обязательно'),
  title: Yup.string().required('Заголовок обязателен'),
  like: Yup.boolean().required('Обязательное поле'),
  status: Yup.string().required('Статус обязателен'),
  template: Yup.string().nullable(),
  imagesSet: Yup.mixed().nullable(),
  images: Yup.mixed().nullable(),
  videoSet: Yup.mixed().nullable(),
  video: Yup.string().nullable(),
});

interface PostFormProps {
  postId: number;
  hasContract: boolean;
  template: string;
  refetch: () => void;
  handleDialogClose: () => void;
}

const PostEditForm = ({
  postId,
  hasContract,
  refetch,
  handleDialogClose,
}: PostFormProps) => {
  const showAlert = useShowAlert();
  const dispatch = useAppDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const isPostsOnModerationFiltersApplied =
    cmsState.isPostsOnModerationFiltersApplied;

  const [deletedMainImage, setDeletedMainImage] = useState<string | null>(null);
  const [deletedImages, setDeletedImages] = useState<
    Array<{ postId: string; imageId: string }>
  >([]);
  const [deletedVideos, setDeletedVideos] = useState<Array<{ id: string }>>([]);
  const [deletedPdfs, setDeletedPdfs] = useState<string[]>([]);
  const [deletedRates, setDeletedRates] = useState<number[]>([]);
  const [deletedRatesImages, setDeletedRatesImages] = useState<number[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    data: post,
    isLoading,
    refetch: refetchPost,
  } = useGetPostToUpdateQuery({ id: String(postId) });

  const { data: templates, isLoading: isLoadingTemplates } =
    useGetTemplatesListQuery();
  const { data: postTypes, isLoading: isLoadingPostTypes } =
    useGetPostTypesQuery();
  const { data: deliveryTypes, isLoading: isLoadingDeliveryTypes } =
    useGetDeliveryTypeQuery();
  const { data: paymentTypes, isLoading: isPaymentTypeLoading } =
    useGetPaymentTypeQuery();
  const { data: subcategories, isSuccess: isSuccessGetSubcategories } =
    useGetSubcategoriesQuery(
      { id: post?.template ?? 0 },
      { skip: isLoading || !post?.template },
    );

  const [editPost] = useEditPostMutation();
  const [addImageToSet] = useAddImageToSetMutation();
  const [addVideoToSet] = useAddVideoToSetMutation();
  const [updatePostStatus] = useLazyUpdatePostStatusQuery();
  const [updateMainImage] = useUpdateMainImageMutation();
  const [deleteMainImage] = useDeleteMainImageMutation();
  const [addPdf] = useAddPdfToSetMutation();
  const [deletePdfFromSet] = useDeletePdfFromSetMutation();
  const [updateConditions] = useUpdateConditionsMutation();
  const [changeExtra] = useUpdateExtraMutation();
  const [changeRates] = useUpdateRatesMutation();
  const [deleteRates] = useDeleteRatesMutation();
  const [addImagesToRates] = useAddImagesToRatesAndServiceMutation();
  const [updateCategoryToPost] = useUpdateCategoryToPostMutation();
  const [deleteRatesImage] = useDeleteRatesImageMutation();
  const [switchPostLowPriceStatus] = useLazySwitchPostLowPriceStatusQuery();
  const [switchPostStarStatus] = useLazySwitchPostStarStatusQuery();

  const calendarOptions = [
    { label: CalendarType.GENERAL, value: 'GENERAL' },
    { label: CalendarType.POST_SINGLE, value: 'POST_SINGLE' },
  ];

  const initialValues = {
    id: postId,
    name: post?.name ?? '',
    title: post?.title ?? '',
    status: post?.status ?? '',
    like: post?.like ?? false,
    lowPrice: post?.lowPrice ?? false,
    star: post?.star ?? false,
    extra: post?.extra ?? [],
    postType: post?.postType ?? '',
    country: post?.country ?? '',
    region: post?.region ?? '',
    city: post?.city ?? '',
    address: post?.address ?? '',
    paymentType: post?.paymentType ?? '',
    deliveryType: post?.deliveryType ?? '',
    priceForDeliveryFix: post?.priceForDeliveryFix ?? '',
    priceForDeliveryKm: post?.priceForDeliveryKm ?? '',
    currency: post?.currency ?? 'RUB',
    conditions: post?.conditions ?? {
      id: 0,
      minTime: 0,
      maxTime: 0,
      radius: 0,
      minPerson: 0,
      maxPerson: 0,
      additionalPrice: 0,
      askForTheAddress: false,
      askTheNumberOfPeople: false,
      askTheDuration: false,
    },
    price: post?.price ?? '',
    image: post?.image ?? null,
    imageFile: null,
    imagesSet: post?.imagesSet ?? null,
    images: null,
    videoSet: post?.videoSet ?? null,
    video: '',
    pdfSet: post?.pdfSet ?? [],
    pdfFiles: null,
    template: post?.template ?? '',
    subcategory: post?.subcategory ?? [],
    calendarType: post?.calendarType ?? '',
  };

  const templateOptions = useMemo(() => {
    if (templates) {
      return templates.map((template) => ({
        value: template.id,
        label: template.name,
      }));
    }
    return [];
  }, [templates]);

  const moveImageToDelete = (imageId: string) => {
    setDeletedImages((prev) => [...prev, { postId: `${postId}`, imageId }]);
  };

  const moveImageFromDelete = (id: string) => {
    setDeletedImages((prev) => prev.filter(({ imageId }) => imageId !== id));
  };

  const moveVideoToDelete = (id: string) => {
    setDeletedVideos((prev) => [...prev, { id }]);
  };

  const moveVideoFromDelete = (id: string) => {
    setDeletedVideos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleRemovePdf = (id: string) => {
    setDeletedPdfs((prev) => [...prev, id]);
  };

  const handleRestorePdf = (id: string) => {
    setDeletedPdfs((prev) => prev.filter((pdfId) => pdfId !== id));
  };

  const handleRemoveRates = (id: number) => {
    setDeletedRates((prev) => [...prev, id]);
  };

  const handleRestoreRates = (id: number) => {
    setDeletedRates((prev) => prev.filter((rateId) => rateId !== id));
  };

  const handleRemoveRatesImage = (id: number) => {
    setDeletedRatesImages((prev) => [...prev, id]);
  };

  const handleRestoreRatesImage = (id: number) => {
    setDeletedRatesImages((prev) => prev.filter((imageId) => imageId !== id));
  };

  const handleDownloadFileClick = useCallback(
    async (key: string) => {
      try {
        const response = await fetch(
          `${ADMIN_SERVER_BASE}/api/downloadPdf?key=${key}`,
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
          link.setAttribute('download', `file_${key}.pdf`);
          document.body.appendChild(link);
          link.click();
          link.parentNode?.removeChild(link);

          setTimeout(() => {
            window.URL.revokeObjectURL(url);
          }, 100);
        } else {
          showAlert({
            message: 'Ошибка',
            type: 'ERROR',
            delay: 8000,
          });
        }
      } catch (e) {
        showAlert({
          message: 'Ошибка загрузки файла',
          type: 'ERROR',
          delay: 8000,
        });
      }
    },
    [showAlert],
  );

  const handlePostDataChange = async (editPostData) => {
    try {
      editPost(editPostData)
        .unwrap()
        .then(() => {
          showAlert({
            message: 'Пост успешно обновлен',
            type: 'SUCCESS',
            delay: 8000,
          });
        })
        .catch((err) => {
          if (err.data === 'Edited') {
            showAlert({
              message: 'Пост успешно обновлен',
              type: 'SUCCESS',
              delay: 8000,
            });
          } else {
            showAlert({
              message: 'Ошибка обновления поста',
              type: 'ERROR',
              delay: 8000,
            });
          }
        });
    } catch {
      showAlert({
        message: 'Ошибка обновления поста',
        type: 'ERROR',
        delay: 8000,
      });
    }
  };

  const handleClose = async () => {
    if (isPostsOnModerationFiltersApplied) {
      dispatch(setIsPostStatusUpdatedWithFiltersApplied(true));
    } else {
      refetch();
    }
    refetchPost();
    handleDialogClose();
  };

  const handleSubmit = async (values: FormikValues) => {
    setIsSubmitting(true);
    const changedExtras: ExtraType[] = [];
    const changedRates: RateUpdate[] = [];
    const imagesToRatesToBeUploaded: { rateId: string; file: File }[] = [];

    values.extra.forEach((extraItem) => {
      extraItem.ratesAndServices.forEach((rate) => {
        if (rate.imageFile) {
          imagesToRatesToBeUploaded.push({
            rateId: rate.id,
            file: rate.imageFile?.[0],
          });
        }

        const initialExtraItem = initialValues.extra.find(
          (initialExtra) => initialExtra.id === extraItem.id,
        );
        if (initialExtraItem) {
          const initialRate = initialExtraItem.ratesAndServices.find(
            (initialRate) => initialRate.id === rate.id,
          );
          if (
            initialRate &&
            (rate.id !== initialRate.id ||
              rate.name !== initialRate.name ||
              rate.price !== initialRate.price)
          ) {
            changedRates.push(rate);
          }
        }
      });
    });

    const isPostChanged =
      values.title !== initialValues.title ||
      values.name !== initialValues.name ||
      values.like !== initialValues.like ||
      values.country !== initialValues.country ||
      values.region !== initialValues.region ||
      values.city !== initialValues.city ||
      values.address !== initialValues.address ||
      values.currency !== initialValues.currency ||
      values.deliveryType !== initialValues.deliveryType ||
      values.paymentType !== initialValues.paymentType ||
      values.postType !== initialValues.postType ||
      values.price !== initialValues.price ||
      values.priceForDeliveryFix !== initialValues.priceForDeliveryFix ||
      values.priceForDeliveryKm !== initialValues.priceForDeliveryKm ||
      values.calendarType !== initialValues.calendarType ||
      values.template !== initialValues.template;
    const isStatusChanged = values.status !== post?.status;
    const isNewImageAdded = values?.images?.length > 0;
    const isNewVideoAdded = Boolean(values?.video);
    const isImageDeleted = deletedImages.length > 0;
    const isVideoDeleted = deletedVideos.length > 0;
    const isMainImageDeleted = Boolean(deletedMainImage);
    const isMainImageUpdated = Boolean(values?.imageFile);
    const isPDFAdded = values?.pdfFiles && values?.pdfFiles.length > 0;
    const idPDFDeleted = deletedPdfs.length > 0;
    const isConditionsChanged =
      values?.conditions?.minTime !== initialValues?.conditions?.minTime ||
      values?.conditions?.maxTime !== initialValues?.conditions?.maxTime ||
      values?.conditions?.radius !== initialValues?.conditions?.radius ||
      values?.conditions?.minPerson !== initialValues?.conditions?.minPerson ||
      values?.conditions?.maxPerson !== initialValues?.conditions?.maxPerson ||
      values?.conditions?.additionalPrice !==
        initialValues?.conditions?.additionalPrice;
    const isExtraChanged = values.extra.some((extra, index) => {
      const initialExtra = initialValues.extra[index];
      if (
        extra.id !== initialExtra.id ||
        extra.type !== initialExtra.type ||
        extra.title !== initialExtra.title
      ) {
        changedExtras.push(extra);
        return true;
      }
      return false;
    });
    const isRatesChanged = values.extra.some((extraItem, index) => {
      const initialExtraItem = initialValues.extra[index];
      if (!initialExtraItem) return true;
      return (
        extraItem.ratesAndServices.length !==
          initialExtraItem.ratesAndServices.length ||
        extraItem.ratesAndServices.some((rate, rateIndex) => {
          const initialRate = initialExtraItem.ratesAndServices[rateIndex];

          return (
            !initialRate ||
            rate.id !== initialRate.id ||
            rate.name !== initialRate.name ||
            rate.price !== initialRate.price
          );
        })
      );
    });
    const isRatesDeleted = deletedRates.length > 0;
    const isImageToRatesToBeUploaded = imagesToRatesToBeUploaded.length > 0;
    const isCategoriesChanged =
      values.subcategory.length !== initialValues.subcategory.length ||
      !values.subcategory.every((value) =>
        initialValues.subcategory.includes(value),
      ) ||
      !initialValues.subcategory.every((value) =>
        values.subcategory.includes(value),
      );
    const isDeletedRatesImages = deletedRatesImages.length > 0;
    const isLowPriceStatusChanged =
      values?.lowPrice !== initialValues?.lowPrice;
    const isStarStatusChanged = values?.star !== initialValues?.star;

    try {
      if (isPostChanged) {
        const editPostData = {
          id: values.id,
          title: values.title,
          name: values.name,
          like: values.like,
          country: values.country,
          region: values.region,
          city: values.city,
          address: values.address,
          currency: values.currency,
          deliveryType: values.deliveryType,
          paymentType: values.paymentType,
          postType: values.postType,
          prepayment: '',
          price: values.price,
          priceForDeliveryFix: values.priceForDeliveryFix,
          priceForDeliveryKm: values.priceForDeliveryKm,
          calendarType: values.calendarType,
          template: values.template,
        };
        await handlePostDataChange(editPostData);
      }

      if (isImageDeleted) {
        await Promise.all(
          deletedImages.map((image) =>
            ModerationAdminService.deletePostImage(image),
          ),
        );
      }

      if (isVideoDeleted) {
        await Promise.all(
          deletedVideos.map((video) =>
            ModerationAdminService.deletePostVideo(video),
          ),
        );
      }

      if (isStatusChanged) {
        await updatePostStatus({ id: postId, status: values.status });
      }

      if (isNewImageAdded) {
        await addImageToSet({ id: postId, image: values.images });
      }

      if (isNewVideoAdded) {
        await addVideoToSet({ id: postId, video: values.video });
      }

      if (isMainImageDeleted) {
        await deleteMainImage({ id: postId, mainImage: null });
      }

      if (isMainImageUpdated) {
        const mainImageFormData = new FormData();
        mainImageFormData.append('id', postId.toString());
        mainImageFormData.append('mainImage', values.imageFile?.[0]);
        await updateMainImage(mainImageFormData);
      }

      if (isPDFAdded) {
        await addPdf({ id: postId, pdf: values.pdfFiles });
      }

      if (idPDFDeleted) {
        const deletionRequests = deletedPdfs.map((id) =>
          deletePdfFromSet({ pdfId: Number(id), postId }),
        );
        await Promise.all([...deletionRequests]);
      }

      if (isConditionsChanged) {
        const conditionsPost: PostConditions = {
          id: values?.conditions?.id ?? 0,
          additionalPrice: values?.conditions?.additionalPrice ?? 0,
          askForTheAddress:
            values.deliveryType === 'NO_DELIVERY'
              ? false
              : values?.conditions?.askForTheAddress,
          askTheDuration:
            values.postType === 'PRODUCT'
              ? false
              : values?.conditions?.askTheDuration,
          askTheNumberOfPeople:
            values.paymentType !== 'PEOPLE'
              ? false
              : values?.conditions?.askTheNumberOfPeople,
          radius: values?.conditions?.radius ?? 0,
          maxPerson: values?.conditions?.maxPerson ?? 0,
          minPerson: values?.conditions?.minPerson ?? 0,
          maxTime: values?.conditions?.maxTime ?? 0,
          minTime: values?.conditions?.minTime ?? 0,
        };
        await updateConditions({ id: postId, conditions: conditionsPost });
      }

      if (isExtraChanged && changedExtras.length > 0) {
        const extrasWithoutRates = changedExtras.map(
          ({ ratesAndServices, ...extra }) => extra,
        );
        const requests = extrasWithoutRates.map((extra) =>
          changeExtra({ postId, extra }),
        );
        await Promise.all(requests);
      }

      if (isRatesChanged && changedRates.length > 0) {
        await changeRates({ id: postId, ratesAndService: changedRates });
      }

      if (isRatesDeleted) {
        const deletionRequests = deletedRates.map((id) =>
          deleteRates({ ratesId: Number(id) }),
        );
        await Promise.all([...deletionRequests]);
      }

      if (isImageToRatesToBeUploaded) {
        const formData = new FormData();
        formData.append('id', postId.toString());
        imagesToRatesToBeUploaded.forEach((image) => {
          formData.append(image.rateId, image.file);
        });
        await addImagesToRates(formData);
      }

      if (isCategoriesChanged) {
        await updateCategoryToPost({ categories: values.subcategory, postId });
      }

      if (isDeletedRatesImages) {
        const deletionRequests = deletedRatesImages.map((id) =>
          deleteRatesImage({ ratesId: Number(id) }),
        );
        await Promise.all([...deletionRequests]);
      }

      if (isLowPriceStatusChanged) {
        await switchPostLowPriceStatus(postId);
      }

      if (isStarStatusChanged) {
        await switchPostStarStatus(postId);
      }

      handleClose();
    } catch (e) {
      console.log(e);
      showAlert({
        message: 'Ошибка при сохранении поста. Попробуйте еще раз.',
        type: 'ERROR',
        delay: 8000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const needToFixDeliveryPrice = (deliveryType: string, postType: string) =>
    (deliveryType === 'FIXED' ||
      deliveryType === 'FIXED_AND_PER_KILOMETER' ||
      deliveryType === 'FIXED_PLUS_FIXED' ||
      deliveryType === 'FREE_LIMITED_FIXED') &&
    postType !== 'RENT';

  const needForKilometerDeliveryPrice = (
    deliveryType: string,
    postType: string,
  ) =>
    (deliveryType === 'FIXED_AND_PER_KILOMETER' ||
      deliveryType === 'FREE_LIMITED_KILOMETER' ||
      deliveryType === 'PER_KILOMETER') &&
    postType !== 'RENT';

  const needRadius = (deliveryType: string) =>
    deliveryType === 'FIXED_PLUS_FIXED' ||
    deliveryType === 'FREE_LIMITED_KILOMETER' ||
    deliveryType === 'FREE_LIMITED_FIXED';

  const statusOptions = useMemo(
    () =>
      Object.keys(StatusEnum).map((key) => ({
        value: key,
        label: StatusEnum[key],
        disabled: key === post?.status || (key === 'PUBLISHED' && !hasContract),
      })),
    [post?.status, hasContract],
  );

  console.log(initialValues.imagesSet);

  return isLoading ? (
    <LoaderMain />
  ) : (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={PostSchema}
      onSubmit={handleSubmit}
    >
      {({ handleSubmit, values }) => {
        return (
          <Form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <Grid container spacing={2}>
              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Информация о посте
                </Typography>
              </Grid>

              <Grid size={12}>
                <FormicTextField name="id" label="ID" disabled />
              </Grid>

              <Grid size={12}>
                <FormicTextField name="name" label="Название" />
              </Grid>

              <Grid size={12}>
                <FormicTextField name="title" label="Описание" multiline />
              </Grid>

              <Grid size={12}>
                <FormikSelectField
                  name="calendarType"
                  label="Тип календаря"
                  options={[
                    {
                      value: '',
                      label: 'Выберите тип календаря',
                      disabled: true,
                    },
                    ...calendarOptions,
                  ]}
                />
              </Grid>

              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Размещение в каталоге
                </Typography>
              </Grid>

              <Grid size={12}>
                <FormikSelectField
                  name="template"
                  label={isLoadingTemplates ? 'Загрузка...' : 'Шаблон услуги:'}
                  options={[
                    {
                      value: '',
                      label: 'Выберите шаблон поста',
                      disabled: true,
                    },
                    ...templateOptions,
                  ]}
                />
              </Grid>

              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Подкатегории
                </Typography>
              </Grid>

              <Grid size={12}>
                {isSuccessGetSubcategories && subcategories?.length > 0 && (
                  <SubcategoryComponentAdmin
                    name="subcategory"
                    initialTemplateId={post?.template}
                    initialSubcategories={post?.subcategory}
                  />
                )}
              </Grid>

              <Grid size={12}>
                <FormikSelectField
                  name="postType"
                  label={isLoadingPostTypes ? 'Загрузка...' : 'Тип объявления:'}
                  options={[
                    {
                      value: '',
                      label: 'Выберите тип объявления',
                      disabled: true,
                    },
                    ...(postTypes ?? []),
                  ]}
                />
              </Grid>

              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Регион предоставления услуги
                </Typography>
              </Grid>

              <Grid size={12}>
                <FormicTextField name="country" label="Страна" />
              </Grid>

              <Grid size={12}>
                <FormicTextField name="region" label="Регион" />
              </Grid>

              <Grid size={12}>
                <FormicTextField name="city" label="Город" />
              </Grid>

              <Grid size={12}>
                <FormicTextField name="address" label="Адрес" />
              </Grid>

              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Статусы IQM
                </Typography>
              </Grid>

              <Grid container size={12} spacing={2} alignItems="center">
                <Grid size={12}>
                  <FormControlLabel
                    control={
                      <Field
                        as={Checkbox}
                        name="like"
                        color="primary"
                        type="checkbox"
                        checked={values.like}
                      />
                    }
                    label="Рекомендовано IQM"
                  />
                </Grid>
                <Grid size={12}>
                  <FormControlLabel
                    control={
                      <Field
                        as={Checkbox}
                        name="lowPrice"
                        color="primary"
                        type="checkbox"
                        checked={values.lowPrice}
                      />
                    }
                    label="Низкая цена"
                  />
                </Grid>
                <Grid size={12}>
                  <FormControlLabel
                    control={
                      <Field
                        as={Checkbox}
                        name="star"
                        color="primary"
                        type="checkbox"
                        checked={values.star}
                      />
                    }
                    label="Звезда"
                  />
                </Grid>
              </Grid>

              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Главное фото поста
                </Typography>
              </Grid>

              {initialValues.image && (
                <Grid size={12}>
                  <Box mt={2} display="flex" gap={2}>
                    <Box
                      key={initialValues.image}
                      position="relative"
                      style={{
                        filter: deletedMainImage ? 'grayscale(100%)' : 'none',
                      }}
                    >
                      <img
                        src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${initialValues.image}`}
                        alt={`preview-${initialValues.image}`}
                        className="rounded-lg w-[300px]"
                      />
                      {!deletedMainImage ? (
                        <Tooltip title="Удалить изображение">
                          <IconButton
                            size="small"
                            onClick={() =>
                              setDeletedMainImage(initialValues.image)
                            }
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
                            onClick={() => setDeletedMainImage(null)}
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

              <Grid size={12}>
                <FormicInputImage
                  name="imageFile"
                  label="Изменить главное фото поста"
                  description="Выберите одно изображение (не более 10Mb)"
                  multiple={false}
                />
              </Grid>

              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Фото
                </Typography>
              </Grid>

              {initialValues.imagesSet &&
                initialValues.imagesSet.length > 0 && (
                  <Grid size={12}>
                    <Grid container spacing={2}>
                      {initialValues.imagesSet.map((image) => (
                        <Grid key={image.id} size={{ xs: 12, sm: 6 }}>
                          <Box
                            position="relative"
                            style={{
                              filter: deletedImages.some(
                                ({ imageId }) => Number(imageId) === image.id,
                              )
                                ? 'grayscale(100%)'
                                : 'none',
                            }}
                          >
                            <img
                              src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${image.path}`}
                              alt={`preview-${image.path}`}
                              className="rounded-md w-[300px]"
                            />
                            {!deletedImages.some(
                              ({ imageId }) => Number(imageId) === image.id,
                            ) ? (
                              <Tooltip title="Удалить изображение">
                                <IconButton
                                  size="small"
                                  onClick={() =>
                                    moveImageToDelete(`${image.id}`)
                                  }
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
                                  onClick={() =>
                                    moveImageFromDelete(`${image.id}`)
                                  }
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

              <Grid size={{ xs: 12 }}>
                <FormicInputImage
                  name="images"
                  label="Добавить изображения"
                  description="Выберите одно или несколько изображений (не более 10Mb каждое)"
                  multiple={true}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Ценовые характеристики
                </Typography>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FormikSelectField
                  name="paymentType"
                  label={isPaymentTypeLoading ? 'Загрузка...' : 'Тип оплаты:'}
                  options={[
                    { value: '', label: 'Выберите тип оплаты', disabled: true },
                    ...(paymentTypes ?? []),
                  ]}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <FormicTextField name="currency" label="Валюта" disabled />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormicTextField name="price" label="Цена" />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Доставка
                </Typography>
              </Grid>

              {initialValues.postType !== 'RENT' && (
                <Grid size={{ xs: 12 }}>
                  <FormikSelectField
                    name="deliveryType"
                    label={
                      isLoadingDeliveryTypes ? 'Загрузка...' : 'Тип доставки:'
                    }
                    options={[
                      {
                        value: '',
                        label: 'Выберите тип доставки',
                        disabled: true,
                      },
                      ...(deliveryTypes ?? []),
                    ]}
                  />
                </Grid>
              )}
              {needToFixDeliveryPrice(values.deliveryType, values.postType) && (
                <Grid size={{ xs: 12 }}>
                  <FormicTextField
                    name="priceForDeliveryFix"
                    label="Фиксированная цена за доставку"
                  />
                </Grid>
              )}

              {needForKilometerDeliveryPrice(
                values.deliveryType,
                values.postType,
              ) && (
                <Grid size={{ xs: 12 }}>
                  <FormicTextField
                    name="priceForDeliveryKm"
                    label="Цена доставки за километр"
                  />
                </Grid>
              )}

              <Grid size={{ xs: 12 }}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Видео
                </Typography>
              </Grid>

              {initialValues.videoSet && initialValues.videoSet.length > 0 && (
                <Grid size={12}>
                  <Grid container spacing={2}>
                    {initialValues.videoSet.map((video, index) => (
                      <Grid size={12} key={video.id}>
                        <Box
                          border={1}
                          borderColor="grey.300"
                          borderRadius={2}
                          p={2}
                          position="relative"
                          display="flex"
                          flexDirection="column"
                          gap={1}
                          style={{
                            backgroundColor: deletedVideos.some(
                              ({ id }) => id === `${video.id}`,
                            )
                              ? 'gray'
                              : 'white',
                          }}
                        >
                          {!deletedVideos.some(
                            ({ id }) => id === `${video.id}`,
                          ) ? (
                            <Tooltip title="Удалить видео">
                              <IconButton
                                size="small"
                                onClick={() => moveVideoToDelete(`${video.id}`)}
                                style={{
                                  position: 'absolute',
                                  top: 8,
                                  right: 8,
                                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                  zIndex: 1,
                                }}
                              >
                                <CloseIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          ) : (
                            <Tooltip title="Восстановить видео">
                              <IconButton
                                size="small"
                                onClick={() =>
                                  moveVideoFromDelete(`${video.id}`)
                                }
                                style={{
                                  position: 'absolute',
                                  top: 8,
                                  right: 8,
                                  backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                  zIndex: 1,
                                }}
                              >
                                <RestoreIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          )}

                          <Typography variant="subtitle1" fontWeight="bold">
                            Видео #{index + 1}
                          </Typography>

                          <Typography variant="subtitle1" fontWeight="bold">
                            URL: {video.path ?? ''}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              )}

              <Grid size={12}>
                <FormicTextField
                  name="video"
                  label="Добавить URL нового видео"
                />
              </Grid>

              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Файлы
                </Typography>
              </Grid>

              {initialValues &&
                initialValues.pdfSet &&
                initialValues.pdfSet.length > 0 && (
                  <Grid size={12}>
                    <Grid container spacing={2}>
                      {initialValues.pdfSet.map((pdf, index) => (
                        <Grid size={12} key={pdf.id}>
                          <Box
                            border={1}
                            borderColor="grey.300"
                            borderRadius={2}
                            p={2}
                            position="relative"
                            display="flex"
                            flexDirection="column"
                            gap={1}
                            style={{
                              backgroundColor: deletedPdfs.includes(pdf.id)
                                ? 'gray'
                                : 'white',
                            }}
                          >
                            {!deletedPdfs.includes(pdf.id) ? (
                              <Tooltip title="Удалить файл">
                                <IconButton
                                  size="small"
                                  onClick={() => handleRemovePdf(pdf.id)}
                                  style={{
                                    position: 'absolute',
                                    top: 8,
                                    right: 8,
                                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                    zIndex: 1,
                                  }}
                                >
                                  <CloseIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            ) : (
                              <Tooltip title="Восстановить файл">
                                <IconButton
                                  size="small"
                                  onClick={() => handleRestorePdf(pdf.id)}
                                  style={{
                                    position: 'absolute',
                                    top: 8,
                                    right: 8,
                                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                    zIndex: 1,
                                  }}
                                >
                                  <RestoreIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            )}

                            <Box
                              display="flex"
                              justifyContent="space-between"
                              alignItems="center"
                              paddingRight={5}
                            >
                              <Typography>Файл #{index + 1}</Typography>
                              <Tooltip title="Скачать файл">
                                <IconButton
                                  aria-label="download"
                                  onClick={() =>
                                    handleDownloadFileClick(pdf.path)
                                  }
                                  size="small"
                                >
                                  <Download />
                                </IconButton>
                              </Tooltip>
                            </Box>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>
                )}
              <Grid size={12} alignItems="center" justifyContent="center">
                <FormicInputTextFile name="pdfFiles" multiple={true} />
              </Grid>

              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Статус поста
                </Typography>
              </Grid>

              {!hasContract && (
                <Grid size={12} display="flex" alignItems="center">
                  <WarningIcon color="warning" />
                  <Typography
                    color="warning.main"
                    variant="body2"
                    style={{ marginLeft: 8 }}
                  >
                    Нельзя опубликовать пост исполнителя, у которого нет
                    договора.
                  </Typography>
                </Grid>
              )}

              <Grid size={12}>
                <FormikSelectField
                  name="status"
                  label="Выберите статус поста"
                  options={[
                    {
                      value: '',
                      label: 'Выберите статус поста',
                      disabled: true,
                    },
                    ...statusOptions,
                  ]}
                />
              </Grid>

              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight="bold">
                  Дополнительные сведения
                </Typography>
              </Grid>

              {values.postType !== 'PRODUCT' && (
                <>
                  <Grid size={12}>
                    <FormicNumberField
                      name="conditions.minTime"
                      label="Минимальное время (в часах):"
                      min={0}
                      step={0.5}
                      max={100}
                    />
                  </Grid>

                  <Grid size={12}>
                    <FormicNumberField
                      name="conditions.maxTime"
                      label="Максимальное время (в часах):"
                      min={0}
                      step={0.5}
                      max={100}
                    />
                  </Grid>
                </>
              )}

              {values.paymentType === 'PEOPLE' && (
                <>
                  <Grid size={12}>
                    <FormicNumberField
                      name="conditions.minPerson"
                      label="Минимальное количество человек:"
                      min={0}
                      step={1}
                      max={100}
                    />
                  </Grid>

                  <Grid size={12}>
                    <FormicNumberField
                      name="conditions.maxPerson"
                      label="Максимальное количество человек:"
                      min={0}
                      step={1}
                      max={100}
                    />
                  </Grid>
                </>
              )}

              {needRadius(values.deliveryType) && (
                <Grid size={12}>
                  <FormicNumberField
                    name="conditions.radius"
                    label="Радиус доставки (км)"
                  />
                </Grid>
              )}

              {values.paymentType === 'HOURS_AND_FIX' && (
                <Grid size={12}>
                  <FormicNumberField
                    name="conditions.additionalPrice"
                    label="Дополнительная цена за час:"
                  />
                </Grid>
              )}

              {values.extra && values.extra.length > 0 && (
                <>
                  <Grid size={12}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      Тарифы и услуги
                    </Typography>
                  </Grid>

                  {values.extra.map((opt, index) => (
                    <React.Fragment key={opt.id}>
                      <Grid size={12}>
                        {values.extra[index].type ===
                        ExtraTypesEnum.SELECT_SINGLE ? (
                          <Typography fontWeight="bold">Тарифы</Typography>
                        ) : (
                          <Typography fontWeight="bold">Услуги</Typography>
                        )}
                      </Grid>

                      <Grid size={12}>
                        <FormikSelectField
                          name={`extra.${index}.type`}
                          label="Вариант тарифа или услуги"
                          options={[
                            {
                              value: '',
                              label: 'Выберите вариант тарифа или услуги',
                              disabled: true,
                            },
                            ...extraTypeOptions,
                          ]}
                        />
                      </Grid>

                      {opt.ratesAndServices.map((rate, rateIndex) => (
                        <Grid container key={rate.id}>
                          <Grid
                            size={12}
                            className="border p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                            sx={{
                              backgroundColor: deletedRates.includes(rate.id)
                                ? 'gray'
                                : 'transparent',
                            }}
                          >
                            {rate.image && (
                              <Grid size={{ xs: 12 }} sx={{ pb: 5 }}>
                                <Box mt={2} display="flex" gap={2}>
                                  <Box
                                    key={rate.image}
                                    position="relative"
                                    style={{
                                      filter:
                                        deletedRatesImages.includes(rate.id) ||
                                        deletedRates.includes(rate.id)
                                          ? 'grayscale(100%)'
                                          : 'none',
                                    }}
                                  >
                                    <img
                                      src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${rate.image}`}
                                      alt={`preview-${rate.image}`}
                                      className="rounded-lg w-[300px]"
                                    />
                                    {!deletedRatesImages.includes(rate.id) ? (
                                      <Tooltip title="Удалить изображение">
                                        <IconButton
                                          size="small"
                                          onClick={() =>
                                            handleRemoveRatesImage(rate.id)
                                          }
                                          style={{
                                            position: 'absolute',
                                            top: 0,
                                            right: 0,
                                            backgroundColor:
                                              'rgba(255, 255, 255, 0.8)',
                                          }}
                                        >
                                          <CloseIcon fontSize="small" />
                                        </IconButton>
                                      </Tooltip>
                                    ) : (
                                      <Tooltip title="Восстановить изображение">
                                        <IconButton
                                          size="small"
                                          onClick={() =>
                                            handleRestoreRatesImage(rate.id)
                                          }
                                          style={{
                                            position: 'absolute',
                                            top: 0,
                                            right: 0,
                                            backgroundColor:
                                              'rgba(255, 255, 255, 0.8)',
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
                              spacing={3}
                              alignItems="center"
                              size={12}
                              sx={{
                                position: 'relative',
                                borderRadius: '8px',
                                pb: '10px',
                              }}
                            >
                              <Grid size={{ xs: 6 }}>
                                <FormicTextField
                                  name={`extra.${index}.ratesAndServices.${rateIndex}.name`}
                                  label="Название тарифа (услуги)"
                                />
                              </Grid>
                              <Grid size={{ xs: 5 }}>
                                <FormicNumberField
                                  name={`extra.${index}.ratesAndServices.${rateIndex}.price`}
                                  label="Цена"
                                  min={0}
                                />
                              </Grid>
                              <Tooltip
                                title={
                                  deletedRates.includes(rate.id)
                                    ? 'Восстановить тариф или услугу'
                                    : 'Удалить тариф или услугу'
                                }
                              >
                                <IconButton
                                  size="small"
                                  onClick={() =>
                                    deletedRates.includes(rate.id)
                                      ? handleRestoreRates(rate.id)
                                      : handleRemoveRates(rate.id)
                                  }
                                  style={{
                                    position: 'absolute',
                                    top: 8,
                                    right: 8,
                                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                    zIndex: 1,
                                  }}
                                >
                                  {deletedRates.includes(rate.id) ? (
                                    <RestoreIcon fontSize="small" />
                                  ) : (
                                    <CloseIcon fontSize="small" />
                                  )}
                                </IconButton>
                              </Tooltip>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }}>
                              <FormicInputImage
                                name={`extra.${index}.ratesAndServices.${rateIndex}.imageFile`}
                                label="Добавить фото"
                                description="Фото для тарифа (не более 10Mb)"
                                multiple={false}
                                disabled={deletedRates.includes(rate.id)}
                              />
                            </Grid>
                          </Grid>
                        </Grid>
                      ))}
                    </React.Fragment>
                  ))}
                </>
              )}

              <Grid
                container
                justifyContent="center"
                alignItems="center"
                size={{ xs: 12 }}
                sx={{ mt: 2 }}
              >
                <Button
                  type="submit"
                  variant="contained"
                  className="bg-slate-600"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <CircularProgress size={24} color="inherit" />
                  ) : (
                    'Сохранить'
                  )}
                </Button>
              </Grid>
            </Grid>
          </Form>
        );
      }}
    </Formik>
  );
};

export default PostEditForm;
