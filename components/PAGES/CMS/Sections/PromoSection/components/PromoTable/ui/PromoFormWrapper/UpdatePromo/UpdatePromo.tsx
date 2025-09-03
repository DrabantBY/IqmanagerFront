import React, { useState } from 'react';
import {
  setPromoFormStatus,
  setSelectedPromo,
} from '../../../../../../../../../../store/CMS/cmsSlice';
import { ImagePromo, promoDTOI } from '../../../model/types';
import PromoForm from '../../PromoForm/PromoForm';
import {
  useAddImageToPromoMutation,
  useAddRulesToPromoMutation,
  useDeleteImageFromPromoMutation,
  useDeleteRulesFromPromoMutation,
  useGetAllPromoQuery,
  useGetPromoByIdQuery,
  useUpdatePromoByIdMutation,
} from '../../../api/PromoTableApi';

import { LoaderMain } from '../../../../../../../../../UI/Loaders/LoaderMain';
import { FormikValues } from 'formik';
import { useAppDispatch } from '../../../../../../../../../../store/store';
import { useShowAlert } from '@common/hooks';

interface UpdatePromoProps {
  promoId: number;
  handleDialogClose: () => void;
}

function UpdatePromo({ promoId, handleDialogClose }: UpdatePromoProps) {
  const dispatch = useAppDispatch();
  const { showAlertSuccess, showAlertError } = useShowAlert();

  const [deletedImages, setDeletedImages] = useState<number[]>([]);
  const [deletedRulesId, setDeletedRulesId] = useState<number | null>(null);

  const {
    data: promo,
    isLoading,
    refetch: refetchPromoById,
  } = useGetPromoByIdQuery(promoId);
  const [updatePromoById] = useUpdatePromoByIdMutation();
  const [addImageToPromo] = useAddImageToPromoMutation();
  const [addRulesToPromo] = useAddRulesToPromoMutation();
  const [deleteRulesFromPromo] = useDeleteRulesFromPromoMutation();
  const [deleteImageFromPromo] = useDeleteImageFromPromoMutation();
  const { refetch } = useGetAllPromoQuery();

  const handleRemoveImage = (id: number) => {
    setDeletedImages((prev) => [...prev, id]);
    showAlertSuccess('Изображение успешно удалено');
  };

  const handleRestoreImage = (id: number) => {
    setDeletedImages((prev) => prev.filter((imageId) => imageId !== id));
    showAlertSuccess('Изображение успешно восстановлено');
  };

  const handleRemoveRules = (id: number) => {
    setDeletedRulesId(id);
    showAlertSuccess('Правила акции успешно удалены');
  };

  const handleRestoreRules = () => {
    setDeletedRulesId(null);
    showAlertSuccess('Правила акции успешно восстановлены');
  };

  const handleSubmitForm = async (values: FormikValues) => {
    if (!promo) return;
    try {
      const formattedDate = new Date(values.date).toISOString();
      const newImages = values.imagesSet.filter(
        (image): image is File => image instanceof File,
      );
      const oldImages = values.imagesSet.filter(
        (image): image is ImagePromo => 'path' in image,
      );
      const isImageDeleted = deletedImages.length > 0;
      const isRulesDeleted = Boolean(deletedRulesId);

      if (isImageDeleted) {
        const deletionRequests = deletedImages.map((id) =>
          deleteImageFromPromo(id),
        );
        await Promise.all([...deletionRequests]);
      }

      if (isRulesDeleted && deletedRulesId != null) {
        await deleteRulesFromPromo(deletedRulesId);
      }

      const promoDTO: promoDTOI = {
        name: values.name,
        status: values.status,
        date: formattedDate,
        imagesSet: oldImages,
      };

      if (!(values.rules[0] instanceof File)) {
        if (!deletedRulesId) {
          promoDTO.rules = values.rules;
        } else {
          promoDTO.rules = undefined;
        }
      }

      await updatePromoById({ promoDTO, id: promo.id }).unwrap();

      if (newImages.length > 0) {
        await addImageToPromo({ id: promo.id, images: newImages }).unwrap();
      }

      if (values.rules[0] instanceof File) {
        const rulesFormData = new FormData();
        rulesFormData.append('rules', values.rules[0]);
        await addRulesToPromo({ id: promo.id, rules: rulesFormData }).unwrap();
      }
      showAlertSuccess('Промоакция успешно изменена');
    } catch {
      showAlertError('Ошибка изменения промо акции');
    }
    refetchPromoById();
    refetch();
    dispatch(setPromoFormStatus(null));
    dispatch(setSelectedPromo(null));
    handleDialogClose();
  };

  return (
    <article className="bg-white rounded-sm p-5">
      {isLoading || !promo ? (
        <LoaderMain />
      ) : (
        <PromoForm
          initialValues={promo}
          onSubmit={handleSubmitForm}
          refetch={refetchPromoById}
          deletedImages={deletedImages}
          deletedRules={deletedRulesId}
          onDeleteImage={handleRemoveImage}
          onDeleteRules={handleRemoveRules}
          onRestoreImage={handleRestoreImage}
          onRestoreRules={handleRestoreRules}
        />
      )}
    </article>
  );
}

export default UpdatePromo;
