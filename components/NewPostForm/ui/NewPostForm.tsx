import Tooltip from '@mui/material/Tooltip';
import Download from '@mui/icons-material/Download';
import Image from 'next/image';
import { ChangeEvent, useCallback, useEffect, useState, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { addNotification } from '../../../store/Notifications/notificationsSlice';
import fallbackBase64Img from '../../../utils/fallbackBase64Img';
import Button from '../../UI/Buttons/Button';
import { CloseIcon } from '../../UI/Icons';
import { Input } from '../../UI/Input/Input';
import { LoaderMain } from '../../UI/Loaders/LoaderMain';
import { LoaderSmall } from '../../UI/Loaders/LoaderSmall';
import { Select } from '../../UI/Select/Select';
import TextArea from '../../UI/TextArea/TextArea';
import {
  useAddVideoSetMutation,
  useCreatePostMutation,
  useDeleteImageFromPostMutation,
  useDeleteMainImageMutation,
  useDeletePdfFromPostMutation,
  useEditPostMutation,
  useGetTemplatesQuery,
  useGetDeliveryTypeQuery,
  useGetPaymentTypeQuery,
  useGetPerformerPostByIdQuery,
  useGetPostTypesQuery,
  useGetSubcategoriesQuery,
  useUploadFilesMutation,
  useUploadMainImageMutation,
  useUploadPdfSetMutation,
} from '../api/newPostFormApi';
import { useNewPostFields } from '../model/selectors/newPostSelectors';
import { useExtraPostActions } from '../model/slice/newPostExtraSlice';
import { useNewPostActions } from '../model/slice/newPostSlice';
import {
  CalendarType,
  DeliveryType,
  Errors,
  PaymentType,
  PostSchema,
  PostType,
  UploadRequest,
} from '../model/types/post';
import AreaSelectionInput from './AreaSelectionInput.tsx/AreaSelectionInput';
import { ExtraPostForm } from './ExtraPostForm';
import IconButton from '@mui/material/IconButton';
import { CLIENT_SERVER_BASE, PERFORMER_SERVER_BASE } from '../../../consts/url';
import { VideoType } from '../../../store/Posts/postByIdSlice';
import ErrorMessages from './ErrorMessage';
import { useCalendarsWithPostSelectQuery } from '../../PAGES/Backoffice/Sections/CalendarSection/model/api/calendarEventApi';
import SubcategoriesComponent from './SubcategoriesComponent/SubcategoriesComponent';
import AddVideoInput from '../../VideoPlayer/ui/AddVideoInput';
import { useUploadVideoMutation, useDeleteVideoMutation, useUploadVideoPreviewMutation } from '../../VideoPlayer/api/VideoApiPerformer';
import VideosDisplayInForm from '../../VideoPlayer/ui/VideoDisplayInForm';

interface NewPostFormProps {
  onSuccess: () => void;
  action?: 'create' | 'edit';
  postId?: number;
}

export const NewPostForm = (props: NewPostFormProps) => {
  const { onSuccess, action = 'create', postId } = props;

  const dispatch = useDispatch();

  const formFields = useNewPostFields();
  const newPostActions = useNewPostActions();
  const extraPostActions = useExtraPostActions(); 

  const {
    data: performerPost,
    isLoading,
    refetch: refetchPost,
  } = useGetPerformerPostByIdQuery(
    { id: postId },
    {
      skip: action === 'create',
      refetchOnMountOrArgChange: true,
    },
  );

  const [isLoadingPost, setIsLoadingPost] = useState<boolean>(false);
  const [images, setImages] = useState<File[]>([]);
  const [pdfs, setPdfs] = useState<File[]>([]);
  const [videosUploaded, setVideosUploaded] = useState<{ video: File; preview?: File }[]>([]);
  const [mainImage, setMainImage] = useState<File | null>(null);
  const [hasPostCalendar, setHasPostCalendar] = useState(formFields.calendarType === 'POST_SINGLE')
  const [isPostCreated, setIsPostCreated] = useState(false);
  const [resultPostType, setResultPostType] = useState<PostType | null>(null);
  const [resultDeliveryType, setResultDeliveryType] =
    useState<DeliveryType | null>(null);
  const [resultPaymentType, setResultPaymentType] =
    useState<PaymentType | null>(null);
  const [resultPostId, setResultPostId] = useState<number | null>(null);
  const [resultPrice, setResultPrice] = useState<number | null>(null);
  const [videoKeys, setVideoKeys] = useState<string[]>([]);
  const [videoPreviewUploaded, setVideoPreviewUploaded] = useState<{ videoId: number; preview: File }[]>([]);

  const { data: paymentType, isLoading: isPaymentTypeLoading } =
    useGetPaymentTypeQuery();

  const {
    data: templates,
    isLoading: isLoadingTemplates,
    isSuccess: isSuccessGetTemplates
  } = useGetTemplatesQuery();

  const { data: subcategories, isSuccess: isSuccessGetSubcategories } =
    useGetSubcategoriesQuery({ id: formFields.template }, {skip: !formFields.template});

  const { data: postTypes, isLoading: isLoadingPostTypes } =
    useGetPostTypesQuery();
  const { data: deliveryTypes, isLoading: isLoadingDeliveryTypes } =
    useGetDeliveryTypeQuery();

  const [createPost, { isLoading: isCreateLoading }] = useCreatePostMutation();
  const [uploadImages] = useUploadFilesMutation();
  const [uploadMainImage] = useUploadMainImageMutation();
  const [deleteImageFromPost] = useDeleteImageFromPostMutation();
  const [deletePdfFromPost] = useDeletePdfFromPostMutation();
  const { refetch: calendarSelectOptRefetch } = useCalendarsWithPostSelectQuery();

  const [editPost, { isLoading: isEditLoading }] = useEditPostMutation();
  const [deleteMainImage] = useDeleteMainImageMutation();

  const [uploadPdfSet] = useUploadPdfSetMutation();
  const [addVideoSet] = useAddVideoSetMutation();
  const [uploadVideo] = useUploadVideoMutation();
  const [deleteVideo] = useDeleteVideoMutation();
  const [uploadVideoPreview] = useUploadVideoPreviewMutation();

  const calendarOptions = useMemo(() => [
    { label: CalendarType.GENERAL, value: 'GENERAL' },
    { label: CalendarType.POST_SINGLE, value: 'POST_SINGLE' }
  ], []);

  useEffect(() => {
    if (action === 'create') {
      newPostActions.clearForm();
    }
  }, [action, newPostActions]);

  useEffect(() => {
    if (isSuccessGetTemplates) {
      newPostActions.setField({ key: 'template', value: templates[0]?.value });
    }
  }, [isSuccessGetTemplates, action, templates, newPostActions]);

  useEffect(() => {
    if (action === 'edit') {
      refetchPost();
    }
  }, [action, refetchPost]);

  useEffect(() => {
    if (performerPost && action === 'edit') {
      newPostActions.setForm(performerPost);
      extraPostActions.setExtraForm(performerPost);
    }
  }, [performerPost, action, newPostActions, extraPostActions]);

  useEffect(() => {
    setHasPostCalendar(formFields.calendarType === 'POST_SINGLE');
  }, [formFields.calendarType]);

  const [errors, setErrors] = useState<Errors>({});

  const handleSaveFile = useCallback(
    async (file) => {
      try {
        const response = await fetch(
          `${PERFORMER_SERVER_BASE}/api/downloadPdf?key=${file.path}`,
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
          link.setAttribute('download', `file_${file.id}.pdf`);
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
    },
    [dispatch],
  );

  const onSuccessFinalActions = (
    id: number,
    postType: PostType,
    deliveryType: DeliveryType,
    paymentType: PaymentType,
    price: number,
  ) => {
    if (action === 'edit') {
      dispatch(
        addNotification({
          message:
            'Объявление отредактировано, вы можете отредактировать дополнительные условия',
          styles: 'INFO',
        }),
      );
    } else {
      dispatch(
        addNotification({
          message:
            'Новое объявление добавлено, необходимо добавить дополнительные условия',
          styles: 'INFO',
        }),
      );
    }

    setIsPostCreated(true);
    setResultPostId(id);
    setResultPostType(postType);
    setResultDeliveryType(deliveryType);
    setResultPaymentType(paymentType);
    setResultPrice(price);
    return;
  };

  const onErrorFinalActions = (message: string) => {
    console.log(message);
    dispatch(
      addNotification({
        message: message,
        styles: 'ERROR',
      }),
    );
  };

  const onPostCreated = async (
    id: number,
    postType: PostType,
    deliveryType: DeliveryType,
    paymentType: PaymentType,
    price: number
  ) => {
    try {
      const handleFinalActions = (success: boolean, message: string) => {
        if (success) {
          onSuccessFinalActions(id, postType, deliveryType, paymentType, price);
        } else {
          onErrorFinalActions(message);
        }
      };
  
      const uploadRequests: UploadRequest[] = [];

      if (videosUploaded.length > 0) {
        const videoUploads = videosUploaded.map((video) =>
          uploadVideo({ postId: id, file: video.video, preview: video?.preview })
          .catch((error) => {
            console.error(`Ошибка загрузки файла ${video.video.name}:`, error);
            return { error, file: video };
          })
        );
        uploadRequests.push(...videoUploads);
      }

      if (videoKeys.length > 0) {
        const videoDeletes = videoKeys.map((videoKey) =>
          deleteVideo({ postId: id, key: videoKey }).catch((error) => {
            console.error(`Ошибка удаления файла ${videoKey}:`, error);
            return { error };
          })
        );
        uploadRequests.push(...videoDeletes);
      }

      if (videoPreviewUploaded.length > 0) {
        const previews = videoPreviewUploaded.map((preview) =>
          uploadVideoPreview(preview).catch((error) => {
            console.error(`Ошибка загрузки обложки видео:`, error);
            return { error };
          })
        );
        uploadRequests.push(...previews);
      }
  
      if (images.length > 0) {
        const formData = new FormData();
        images.forEach((item) => formData.append('images', item));
        formData.append('id', id.toString());
        uploadRequests.push(
          uploadImages(formData)
            .unwrap()
            .then(() => console.log('Successfully uploaded images'))
            .catch((err) => {
              if (err.data !== 'Successfully') {
                throw new Error('Не удалось добавить фото для поста');
              }
            })
        );
      }
  
      if (pdfs.length > 0) {
        const formData = new FormData();
        pdfs.forEach((item) => formData.append('pdf', item));
        formData.append('id', id.toString());
        uploadRequests.push(
          uploadPdfSet(formData)
            .unwrap()
            .then(() => console.log('Successfully uploaded pdf'))
            .catch((err) => {
              if (err.data !== 'Successfully') {
                throw new Error('Не удалось добавить pdf для поста');
              }
            })
        );
      }
  
      if (mainImage) {
        const mainImageFormData = new FormData();
        mainImageFormData.append('mainImage', mainImage);
        mainImageFormData.append('id', id.toString());
        uploadRequests.push(
          uploadMainImage(mainImageFormData)
            .unwrap()
            .then(() => {
              console.log('Successfully uploaded main image');
              setMainImage(null);
            })
            .catch((err) => {
              if (err.data !== 'Successfully add main image') {
                throw new Error('Не удалось добавить главное изображение');
              }
              setMainImage(null);
            })
        );
      }
  
      const results = await Promise.allSettled(uploadRequests);
  
      const errors = results.filter((res) => res.status === 'rejected');
      if (errors.length > 0) {
        console.error('Ошибки загрузки:', errors);
      }
  
      handleFinalActions(errors.length === 0, 'Не удалось загрузить некоторые файлы');
    } catch (error) {
      console.error('Ошибка в процессе создания поста:', error);
      if (action === 'edit') {
        onErrorFinalActions('Не удалось отредактировать объявление, попробуйте еще раз');
      } else {
        onErrorFinalActions('Не удалось добавить объявление, попробуйте еще раз');
      }
    } finally {
      setIsLoadingPost(false);
    }
  };

  if (isLoading) return <LoaderMain />;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    newPostActions.setField({ key: name as keyof PostSchema, value });
  };
  const handleChangeTextArea = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    newPostActions.setField({ key: name as keyof PostSchema, value });
  };

  const handleChangeNumber = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const { name, value, max } = e.target;

    if (Number.isNaN(+value) || (max && +value > Number(max))) return;

    newPostActions.setField({ key: name as keyof PostSchema, value: +value });
  };

  const onChangeImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;
    setImages(Array.from(files));
  };

  const onChangePDF = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;
    setPdfs(Array.from(files));
  };

  const onChangeMainImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;
    setMainImage(files[0]);
  };

  const onChangePaymentType = (value: PaymentType) => {
    newPostActions.setField({ key: 'paymentType', value });
  };

  const onChangeCategory = (value: number) => {
    newPostActions.setField({ key: 'template', value: +value });
  };

  const onChangeSubCategory = (e: ChangeEvent<HTMLInputElement>) => {
    const subcategoryValue = Number(e.target.value);
    const updatedSubcategories = e.target.checked
      ? [...formFields.subcategory, subcategoryValue]
      : formFields.subcategory.filter((value) => value !== subcategoryValue);
    newPostActions.setField({
      key: 'subcategory',
      value: updatedSubcategories,
    });
  };

  const addVideoLink = () => {
    const tempId = Number(new Date());
    newPostActions.setField({
      key: 'videos',
      value: [...formFields.videos as VideoType[], { id: tempId , path: ''}],
    });
  };

  const onDeleteVideoLink = (id: number) => {
    const filteredVideo = (formFields.videos as VideoType[]).filter(
      (video) => video.id !== id,
    );
    newPostActions.setField({ key: 'videos', value: filteredVideo });
  };

  const onDeleteVideo = (key: string, id: number) => {
    setVideoKeys((prev) => [...prev, key]); 
    const filteredVideo = (formFields.videos as VideoType[]).filter(
      (video) => video.id !== id,
    );
    newPostActions.setField({ key: 'videos', value: filteredVideo });
  };

  const handlePreviewChange = (data: { videoId: number; preview: File }) => {
    setVideoPreviewUploaded((prev) => {
      const existingIndex = prev.findIndex((item) => item.videoId === data.videoId);
      if (existingIndex !== -1) {
        const updatedPreviews = [...prev];
        updatedPreviews[existingIndex] = data;
        return updatedPreviews;
      }
      return [...prev, data];
    });
  };

  const handlePreviewRemove = (videoId: number) => {
    setVideoPreviewUploaded((prev) => prev.filter((item) => item.videoId !== videoId));
  };

  const onChangeVideoLink = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;
    const updatedVideoLinks =formFields.videos.map((video, i) => i === index ? {...video, path: value} : video);
    newPostActions.setField({
      key: 'videos',
      value: updatedVideoLinks,
    });
  };

  const onChangePostType = (value: PostType) => {
    newPostActions.setField({ key: 'postType', value });
  };

  const onChangeDeliveryType = (value: DeliveryType) => {
    newPostActions.setField({ key: 'deliveryType', value });
  };

const onChangeCalendarType = (value: 'GENERAL' | 'POST_SINGLE') => {
  newPostActions.setField({ key: 'calendarType', value });
  if(value === 'POST_SINGLE'){
    setHasPostCalendar(true);
  } else {
    setHasPostCalendar(false);
  }
}

  const onRemoveImage = (postId: number, imageId: number, keyImage: string) => {
    deleteImageFromPost({ postId, imageId, keyImage })
      .unwrap()
      .then((res) => {
        refetchPost();
        return res;
      })
      .catch((err) => {
        console.log(err);
        refetchPost();
      });
  };

  const onRemoveMainImage = (postId: number) => {
    if (action === 'edit') {
      deleteMainImage({ postId })
        .unwrap()
        .then((res) => {
          refetchPost();
          return res;
        })
        .catch((err) => {
          console.log(err);
          refetchPost();
        });
    }
  };

  const onRemovePDF = (postId: number, pdfId: number) => {
    deletePdfFromPost({ postId, pdfId })
      .unwrap()
      .then((res) => {
        refetchPost();
        return res;
      })
      .catch((err) => {
        console.log(err);
        refetchPost();
      });
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoadingPost(true);
    const dataToSend = {
      address: formFields.address,
      template: formFields.template,
      city: formFields.city,
      country: formFields.country,
      currency: formFields.currency,
      deliveryType: formFields.deliveryType,
      name: formFields.name,
      paymentType: formFields.paymentType,
      postType: formFields.postType,
      prepayment: formFields.prepayment,
      price: formFields.price,
      priceForDeliveryFix: formFields.priceForDeliveryFix,
      priceForDeliveryKm: formFields.priceForDeliveryKm,
      region: formFields.region,
      subcategory: formFields.subcategory,
      title: formFields.title,
      videos: formFields.videos.map((video) => video.path).filter((path) => path.trim() !== ''),
      calendarType: formFields.calendarType ?? 'GENERAL',
    };

    const isValid = validateForm();

    if (action === 'edit' && typeof postId === 'number' && isValid) {
      return editPost({ id: postId, ...dataToSend })
        .unwrap()
        .then((res) =>{
          calendarSelectOptRefetch()
          onPostCreated(
            res.id,
            res.postType,
            res.deliveryType,
            res.paymentType,
            res.price,
          )}
        )
        .catch((err) => {
          console.log(err);
          newPostActions.clearForm();
          dispatch(
            addNotification({
              message: 'Не удалось отредактировать объявление',
              styles: 'ERROR',
            }),
          );
        });
    }

    if(isValid){
      createPost(dataToSend)
      .unwrap()
      .then((res) => {
        calendarSelectOptRefetch();
        onPostCreated(
          res.id,
          res.postType,
          res.deliveryType,
          res.paymentType,
          res.price,
        );
      })
      .catch((err) => console.log(err));
    }
  };

  const needToFixDeliveryPrice = () => {
    if (formFields.deliveryType === 'FIXED' && formFields.postType !== 'RENT')
      return true;
    if (
      formFields.deliveryType === 'FIXED_AND_PER_KILOMETER' &&
      formFields.postType !== 'RENT'
    )
      return true;
    if (
      formFields.deliveryType === 'FIXED_PLUS_FIXED' &&
      formFields.postType !== 'RENT'
    )
      return true;
    if (
      formFields.deliveryType === 'FREE_LIMITED_FIXED' &&
      formFields.postType !== 'RENT'
    )
      return true;

    return false;
  };

  const needForKilometerDeliveryPrice = () => {
    if (
      formFields.deliveryType === 'FIXED_AND_PER_KILOMETER' &&
      formFields.postType !== 'RENT'
    )
      return true;
    if (
      formFields.deliveryType === 'FREE_LIMITED_KILOMETER' &&
      formFields.postType !== 'RENT'
    )
      return true;
    if (
      formFields.deliveryType === 'PER_KILOMETER' &&
      formFields.postType !== 'RENT'
    )
      return true;
    return false;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formFields.template) {
      newErrors.template = 'Поле Шаблон услуги обязательно для заполнения';
    }
    if (formFields.subcategory.length === 0) {
      newErrors.subcategory = 'Необходимо выбрать хотя бы одну подкатегорию';
    }
    if (!formFields.postType) {
      newErrors.postType = 'Поле Тип объявления обязательно для заполнения';
    }
    if (!formFields.country) {
      newErrors.country = 'Поле Страна обязательно для заполнения';
    }
    if (!formFields.region) {
      newErrors.region = 'Поле Регион обязательно для заполнения';
    }
    if (!formFields.city) {
      newErrors.city = 'Поле Город обязательно для заполнения';
    }
    if (!formFields.address) {
      newErrors.address = 'Поле Адрес обязательно для заполнения';
    }
    if (!formFields.name) {
      newErrors.name = 'Поле Наименование обязательно для заполнения';
    }
    if (!formFields.title) {
      newErrors.title = 'Поле Описание обязательно для заполнения';
    }
    if (!mainImage && !formFields.image) {
      newErrors.mainImage = 'Поле Главное фото поста обязательно для заполнения';
    }
    if(!formFields.price){
      newErrors.price = 'Поле Цена в RUB обязательно для заполнения';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  if (isEditLoading || isCreateLoading) {
    return <LoaderSmall />;
  }

  return (
    <>
      {!isPostCreated && (
        <div className="animate-fadein p-6 flex flex-col items-center lg:w-1/2 md:w-3/4 sm:w-full bg-white rounded-iqXS">
          <h3 className="subtitle font-bold mb-6 text-iqPurple">
            {action === 'edit'
              ? 'Редактирование объявления'
              : ' Добавление объявления'}
          </h3>
          <form
            action=""
            onSubmit={onSubmit}
            className="flex flex-col items-start w-full"
          >
            <h3 className="boldText mb-6">Размещение в каталоге</h3>
            <Select
              placeholder="Шаблон услуги"
              name="template"
              disabled={isLoading}
              label={isLoadingTemplates ? 'Загрузка...' : 'Шаблон услуги:'}
              value={formFields.template}
              options={templates}
              onChange={onChangeCategory}
            />
            <h3 className="boldText my-6">Варианты подкатегорий</h3>
            <div className="flex gap-x-2 flex-wrap mb-4">
              {isSuccessGetSubcategories && subcategories?.length > 0 && (
              <SubcategoriesComponent 
                subcategories={subcategories} 
                onChangeSubCategory={onChangeSubCategory } 
                selectedSubcategories={formFields.subcategory}
              />
              )}
            </div>
            <Select
              placeholder="Тип объявления"
              name="postType"
              label={isLoadingPostTypes ? 'Загрузка...' : 'Тип объявления:'}
              value={formFields.postType}
              options={postTypes}
              onChange={onChangePostType}
            />
            <>
              <h3 className="boldText my-6">Регион предоставления услуги</h3>
              <AreaSelectionInput />
              <Input
                label="Адрес:"
                placeholder="Пример: ул. Пушкина д.51"
                name="address"
                value={formFields.address}
                onChange={handleChange}
              />
            </>
            <h3 className="boldText my-6">Основные сведения</h3>
            <Input
              label="Наименование:"
              placeholder="Пример: Детский праздник"
              name="name"
              value={formFields.name}
              onChange={handleChange}
            />
            <TextArea
              label="Описание:"
              name="title"
              onChange={handleChangeTextArea}
              placeholder="Описание объявления"
              value={formFields.title}
            />
            <h3 className="boldText my-6">Фото</h3>
            {formFields.image && (
              <div
                key={formFields.image}
                className="relative w-[130px] flex gap-x-1"
              >
                <Image
                  alt="main post image"
                  width={100}
                  height={100}
                  src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${formFields.image}`}
                  className="pointer-events-none"
                  placeholder="blur"
                  blurDataURL={fallbackBase64Img}
                />
                <CloseIcon
                  width={18}
                  height={18}
                  className="absolute text-iqGray cursor-pointer hover:fill-iqDarkGray h-[18px] w-[18px] top-[2px] right-[8px] z-50"
                  onClick={() => onRemoveMainImage(postId)}
                />
              </div>
            )}
            <Input
              placeholder="главное фото"
              type="file"
              accept="image/*,.jpg,.jpeg,.png,.web"
              name="photo"
              label="Главное фото поста (не более 10Mb):"
              onChange={onChangeMainImage}
            />
            <div className="flex gap-x-2 flex-wrap w-full">
              {formFields.imagesSet?.map((image) => (
                <div key={image.id} className="relative w-[130px] flex gap-x-1">
                  <Image
                    alt="current post image"
                    width={100}
                    height={100}
                    src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${image.path}`}
                    className="pointer-events-none"
                    placeholder="blur"
                    blurDataURL={fallbackBase64Img}
                  />
                  <CloseIcon
                    width={18}
                    height={18}
                    className="absolute text-iqGray cursor-pointer hover:fill-iqDarkGray h-[18px] w-[18px] top-[2px] right-[8px] z-50"
                    onClick={() => onRemoveImage(postId, +image.id, image.path)}
                  />
                </div>
              ))}
            </div>
            <Input
              placeholder="Название"
              type="file"
              multiple={true}
              accept="image/*,.jpg,.jpeg,.png,.web"
              name="photo"
              required={false}
              label="Фото (не более 10Mb):"
              onChange={onChangeImages}
            />
            <h3 className="boldText my-6">Загрузка видео файлов</h3>
            <AddVideoInput 
              name="videosUploaded"
              onFilesChange={setVideosUploaded}
            />

            <VideosDisplayInForm 
              videos={formFields.videos.map((video, index) =>
                typeof video === 'string' ? { id: index, path: video } : video
              )} 
              onDeleteVideo={onDeleteVideo}
              onDeleteVideoLink={onDeleteVideoLink} 
              onChangeVideoLink={onChangeVideoLink} 
              onAddVideoLink={addVideoLink}
              onPreviewChange={handlePreviewChange}
              onPreviewRemove={handlePreviewRemove}
              action={action}
            />
            
            <h3 className="boldText my-6">Файлы</h3>
            <div className="flex gap-x-2 flex-wrap w-full">
              {formFields.pdfSet?.map((pdf) => (
                <div
                  key={pdf.id}
                  className="relative w-[130px] flex gap-x-2 items-center"
                >
                  <div className="flex gap-x-2 items-center">
                    <p className="text">Файл {pdf.id}</p>
                    <Tooltip title={`Сохранить файл ${pdf.id}`}>
                      <IconButton
                        aria-label="download"
                        onClick={() => handleSaveFile(pdf)}
                        size="small"
                      >
                        <Download />
                      </IconButton>
                    </Tooltip>
                  </div>
                  <CloseIcon
                    width={18}
                    height={18}
                    className="text-iqGray cursor-pointer hover:fill-iqDarkGray h-[18px] w-[18px]"
                    onClick={() =>
                      onRemovePDF(postId, Number(pdf.id))
                    }
                  />
                </div>
              ))}
            </div>
            <Input
              placeholder="название"
              type="file"
              multiple={true}
              accept="application/pdf"
              name="pdf"
              required={false}
              label="Файл (формат: pdf):"
              onChange={onChangePDF}
            />
            <>
              <h3 className="boldText my-6">Ценовые характеристики</h3>
              <Select
                label={isPaymentTypeLoading ? 'Загрузка...' : 'Тип оплаты:'}
                disabled={isPaymentTypeLoading}
                name="paymentType"
                value={formFields.paymentType}
                onChange={onChangePaymentType}
                options={paymentType}
              />
              {/* <Input
                placeholder="RUB"
                label="Валюта:"
                name="currency"
                disabled
                value={formFields.currency}
              /> */}
              {/* <Input
                label="Предоплата (в процентах):"
                placeholder="20"
                name="prepayment"
                min={0}
                step={1}
                max={100}
                value={formFields.prepayment}
                onChange={handleChangeNumber}
              /> */}
              <p className="smallText mb-2 text-iqGray">
                *Цена, указанная в поле ниже, не будет учитываться в случае последующего создания специальных Тарифов. 
                В качестве базовой цены будет взят тариф который выбрал пользователь.
              </p>
              <Input
                placeholder="Цена в RUB"
                name="price"
                label="Цена в RUB:"
                value={formFields.price}
                onChange={handleChangeNumber}
              />
            </>
            <>
              {formFields.postType !== 'RENT' && (
                <>
                  <h3 className="boldText my-6">Доставка</h3>
                  <Select
                    placeholder="вид доставки"
                    name="deliveryType"
                    value={formFields.deliveryType}
                    label={
                      isLoadingDeliveryTypes ? 'Загрузка...' : 'Тип доставки:'
                    }
                    disabled={isLoadingDeliveryTypes}
                    options={deliveryTypes}
                    onChange={onChangeDeliveryType}
                  />
                </>
              )}
              {needToFixDeliveryPrice() && (
                <Input
                  label="Фиксированная цена за доставку:"
                  placeholder="название"
                  name="priceForDeliveryFix"
                  value={formFields.priceForDeliveryFix}
                  onChange={handleChangeNumber}
                />
              )}
              {needForKilometerDeliveryPrice() && (
                <Input
                  placeholder="Цена доставки за километр:"
                  name="priceForDeliveryKm"
                  label="Цена за километр:"
                  value={formFields.priceForDeliveryKm}
                  onChange={handleChangeNumber}
                />
              )}
            </>
            <>
              <h3 className="boldText my-6">Календарь</h3>
              <Select
                label={'Тип календаря:'}
                name="calendarType"
                value={formFields.calendarType}
                onChange={onChangeCalendarType}
                options={calendarOptions}
              />
            </>
            {Object.keys(errors).length > 0 && <ErrorMessages errors={errors} isEdit={action === 'edit' && typeof postId === 'number'}/>}
            <Button
              type="submit"
              style="FANCY"
              title="Сохранить"
              className="self-center"
              disabled={isCreateLoading || isEditLoading || isLoadingPost}
            />
          </form>
        </div>
      )}
      {isPostCreated && (
        <div className="animate-fadein p-6 flex flex-col items-center lg:w-1/2 md:w-3/4 sm:w-full bg-white rounded-iqXS">
          <ExtraPostForm
            onSuccess={onSuccess}
            deliveryType={resultDeliveryType}
            paymentType={resultPaymentType}
            postType={resultPostType}
            postId={resultPostId}
            extraId={performerPost ? performerPost.extra[0]?.id : null}
            actionVariant={action}
            postPrice={resultPrice}
          />
        </div>
      )}
    </>
  );
};
