import React from 'react';
import { setPromoFormStatus } from '../../../../../../../../../../store/CMS/cmsSlice';
import {
  useAddImageToPromoMutation,
  useAddPromoMutation,
  useAddRulesToPromoMutation,
  useGetAllPromoQuery,
} from '../../../api/PromoTableApi';
import PromoForm from '../../PromoForm/PromoForm';
import { addNotification } from '../../../../../../../../../../store/Notifications/notificationsSlice';
import { FormikValues } from 'formik';
import { useAppDispatch } from '../../../../../../../../../../store/store';

const initialFormState = {
  name: '',
  status: 'ACTIVE',
  date: '',
  imagesSet: [],
  rules: '',
};

function CreatePromo({ handleDialogClose }) {
  const dispatch = useAppDispatch();
  const [addPromo] = useAddPromoMutation();
  const [addImageToPromo] = useAddImageToPromoMutation();
  const [addRulesToPromo] = useAddRulesToPromoMutation();
  const { refetch } = useGetAllPromoQuery();

  const handleSubmitForm = async (values: FormikValues) => {
    try {
      const formattedDate = new Date(values.date).toISOString();
      const formData = {
        name: values.name,
        status: values.status,
        date: formattedDate,
      };

      const { id } = await addPromo({ promoDTO: formData }).unwrap();

      if (values.imagesSet && values.imagesSet.length > 0) {
        await addImageToPromo({ id, images: values.imagesSet }).unwrap();
      }

      if (values.rules) {
        const formData = new FormData();
        formData.append('rules', values.rules[0]);
        await addRulesToPromo({ id, rules: formData }).unwrap();
      }
      refetch();
      dispatch(setPromoFormStatus(null));
      handleDialogClose();
      dispatch(
        addNotification({
          message: 'Промоакция успешно добавлена',
          styles: 'SUCCESS',
        }),
      );
    } catch (err) {
      dispatch(
        addNotification({
          message: 'Ошибка загрузки промо акции',
          styles: 'ERROR',
        }),
      );
    }
  };

  return (
    <article className="bg-white rounded-sm p-5">
      <PromoForm initialValues={initialFormState} onSubmit={handleSubmitForm} />
    </article>
  );
}

export default CreatePromo;
