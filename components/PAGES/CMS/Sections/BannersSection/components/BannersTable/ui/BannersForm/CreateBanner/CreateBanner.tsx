import { FormikValues } from 'formik';
import React from 'react';
import { setBannerFormStatus } from '../../../../../../../../../../store/CMS/cmsSlice';
import { addNotification } from '../../../../../../../../../../store/Notifications/notificationsSlice';
import {
  useAddBannerMutation,
  useAddImageToBannerMutation,
  useGetAllBannersQuery,
} from '../../../api/BannersTableApi';
import BannerCustomForm from '../Form/BannerCustomForm';
import { useAppDispatch } from '../../../../../../../../../../store/store';

const initialFormState = {
  bannerBackgroundImage: '',
  bannerVisible: '',
  linkAddress: '',
  linkInscription: '',
  linkPresence: '',
  serialNumber: '',
  title: '',
};

function CreateBanner({ handleDialogClose }) {
  const dispatch = useAppDispatch();
  const [addBanner] = useAddBannerMutation();
  const [addImageToBanner] = useAddImageToBannerMutation();
  const { refetch } = useGetAllBannersQuery();

  const handleSubmitForm = async (values: FormikValues) => {
    try {
      const formData = {
        bannerBackgroundImage: null,
        bannerVisible: values.bannerVisible,
        linkAddress: values.linkAddress,
        linkInscription: values.linkInscription,
        linkPresence: values.linkPresence,
        serialNumber: values.serialNumber,
        title: values.title,
      };

      const { id } = await addBanner({ bannerDTO: formData }).unwrap();

      if (values.bannerBackgroundImage) {
        const selectedImage = values.bannerBackgroundImage[0];
        await addImageToBanner({ id, image: selectedImage }).unwrap();
      }
      refetch();
      dispatch(setBannerFormStatus(null));
      handleDialogClose();
      dispatch(
        addNotification({
          message: 'Новый баннер успешно добавлен',
          styles: 'SUCCESS',
        }),
      );
    } catch (err) {
      dispatch(
        addNotification({
          message: 'Ошибка загрузки баннера',
          styles: 'ERROR',
        }),
      );
    }
  };

  return (
    <article className="bg-white rounded-sm p-5">
      <BannerCustomForm
        initialValues={initialFormState}
        onSubmit={handleSubmitForm}
      />
    </article>
  );
}

export default CreateBanner;
