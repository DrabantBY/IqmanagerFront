import React, { useState } from 'react';
import {
  setBannerFormStatus,
  setSelectedBanner,
} from '../../../../../../../../../../store/CMS/cmsSlice';
import { addNotification } from '../../../../../../../../../../store/Notifications/notificationsSlice';
import { LoaderMain } from '../../../../../../../../../UI/Loaders/LoaderMain';
import {
  useAddImageToBannerMutation,
  useDeleteImageFromBannerMutation,
  useGetAllBannersQuery,
  useGetBannerByIdQuery,
  useUpdateBannerMutation,
} from '../../../api/BannersTableApi';
import BannerCustomForm from '../Form/BannerCustomForm';
import { useAppDispatch } from '../../../../../../../../../../store/store';

interface UpdateBannerProps {
  bannerId: number;
  handleDialogClose: () => void;
}

function UpdateBanner({ bannerId, handleDialogClose }: UpdateBannerProps) {
  const dispatch = useAppDispatch();
  const {
    data: banner,
    isLoading,
    refetch: refetchBannerById,
  } = useGetBannerByIdQuery(bannerId);
  const [updateBannerById] = useUpdateBannerMutation();
  const [addImageToBanner] = useAddImageToBannerMutation();
  const [deleteImageFromBanner] = useDeleteImageFromBannerMutation();

  const [deletedImage, setDeletedImage] = useState<null | number>(null);
  const { refetch } = useGetAllBannersQuery();

  const handleSubmitForm = async (values: any) => {
    try {
      const { ...formData } = values;
      const initialValues = banner;

      if (!initialValues) return;

      const changedFields = Object.keys(formData).reduce((acc, key) => {
        if (
          key !== 'bannerBackgroundImage' &&
          formData[key] !== initialValues[key as keyof typeof initialValues]
        ) {
          acc[key] = formData[key];
        }
        return acc;
  
      }, {} as any);

      const bannerBackgroundImage = formData.bannerBackgroundImage?.[0];
      const isImageFile = bannerBackgroundImage instanceof File;

      if (deletedImage && bannerBackgroundImage && !isImageFile) {
        await deleteImageFromBanner(deletedImage);
      }

      if (isImageFile && Object.keys(changedFields).length === 0) {
        await addImageToBanner({
          id: bannerId,
          image: bannerBackgroundImage,
        }).unwrap();
      } else if (Object.keys(changedFields).length > 0 && !isImageFile) {
        await updateBannerById({ id: bannerId, bannerDTO: formData }).unwrap();
      } else if (Object.keys(changedFields).length > 0 && isImageFile) {
        const bannerDTO = { ...formData, bannerBackgroundImage: null };
        await updateBannerById({ id: bannerId, bannerDTO }).unwrap();
        await addImageToBanner({
          id: bannerId,
          image: bannerBackgroundImage,
        }).unwrap();
      }

      dispatch(
        addNotification({
          message: 'Баннер успешно изменен',
          styles: 'SUCCESS',
        }),
      );
    } catch (err) {
      dispatch(
        addNotification({
          message: 'Ошибка изменения баннера',
          styles: 'ERROR',
        }),
      );
    }

    refetchBannerById();
    refetch();
    dispatch(setBannerFormStatus(null));
    dispatch(setSelectedBanner(null));
    handleDialogClose();
  };

  return (
    <article className="bg-white rounded-sm p-5">
      {isLoading || !banner ? (
        <LoaderMain />
      ) : (
        <BannerCustomForm
          initialValues={{
            ...banner,
            bannerBackgroundImage: banner.bannerBackgroundImage ?? '',
          }}
          onSubmit={handleSubmitForm}
          deletedImage={deletedImage}
          setDeletedImage={setDeletedImage}
        />
      )}
    </article>
  );
}

export default UpdateBanner;
