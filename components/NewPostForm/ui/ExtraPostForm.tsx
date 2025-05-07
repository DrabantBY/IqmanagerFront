import { nanoid } from '@reduxjs/toolkit';
import Image from 'next/image';
import { ChangeEvent, useEffect, useState } from 'react';
import { addNotification } from '../../../store/Notifications/notificationsSlice';
import { ExtraTypesEnum } from '../../../store/Posts/postByIdSlice';
import fallbackBase64Img from '../../../utils/fallbackBase64Img';
import Button from '../../UI/Buttons/Button';
import { CloseIcon } from '../../UI/Icons';
import { Input } from '../../UI/Input/Input';
import { LoaderSmall } from '../../UI/Loaders/LoaderSmall';
import { Select } from '../../UI/Select/Select';
import {
  useAddConditionsToPostMutation,
  useAddExtraToPostMutation,
  useAddRatesToPostMutation,
  useDeleteRatesMutation,
  useUpdateExtraToPostMutation,
  useUpdateRatesToPostMutation,
  useUploadImagesToRatesAndServicesMutation,
} from '../api/newPostFormApi';
import { useExtraPostFields } from '../model/selectors/newPostSelectors';
import { useExtraPostActions } from '../model/slice/newPostExtraSlice';
import { useNewPostActions } from '../model/slice/newPostSlice';

import {
  DeliveryType,
  ExtraNewPostSchema,
  PaymentType,
  PerformerConditionsType,
  PerformerExtraType,
  PostType,
} from '../model/types/post';
import { CLIENT_SERVER_BASE } from '../../../consts/url';
import { useAppDispatch } from '../../../store/store';

const mapExtraType: Record<ExtraTypesEnum, string> = {
  SELECT_SINGLE: 'Возможно выбрать один из вариантов',
  SELECT_MULTIPLE: 'Возможно выбрать несколько вариантов',
};

const extraTypeOptions = [
  {
    label: mapExtraType[ExtraTypesEnum.SELECT_SINGLE],
    value: ExtraTypesEnum.SELECT_SINGLE,
  },
  {
    label: mapExtraType[ExtraTypesEnum.SELECT_MULTIPLE],
    value: ExtraTypesEnum.SELECT_MULTIPLE,
  },
];

interface ExtraPostFormProps {
  onSuccess: () => void;
  postId?: number;
  paymentType?: PaymentType;
  deliveryType?: DeliveryType;
  postType?: PostType;
  extraId?: number;
  actionVariant?: 'create' | 'edit';
  postPrice?: number;
}

export const ExtraPostForm = (props: ExtraPostFormProps) => {
  const {
    onSuccess,
    postId,
    paymentType,
    deliveryType,
    postType,
    extraId,
    actionVariant,
    postPrice,
  } = props;

  const dispatch = useAppDispatch();

  const formFields = useExtraPostFields();
  const extraPostActions = useExtraPostActions();
  const newPostActions = useNewPostActions();

  const [initialRatesAndServices, _] = useState(formFields.ratesAndServices);
  const [isVisibleExtra, setIsVisibleExtra] = useState<boolean>(false);
  const [extraImages, setExtraImages] = useState<Record<string, File> | null>(
    null,
  );

  const [addConditions, { isLoading: isAddConditionsLoading }] =
    useAddConditionsToPostMutation();
  const [addExtra, { isLoading: isAddExtraLoading }] =
    useAddExtraToPostMutation();
  const [updateExtra, { isLoading: isUpdateExtraLoading }] =
    useUpdateExtraToPostMutation();
  const [addRates, { isLoading: isAddRatesLoading }] =
    useAddRatesToPostMutation();
  const [updateRates, { isLoading: isUpdateRatesLoading }] =
    useUpdateRatesToPostMutation();
  const [deleteRates] = useDeleteRatesMutation();

  const [uploadImagesToRates] = useUploadImagesToRatesAndServicesMutation();

  useEffect(() => {
    if (actionVariant === 'create') {
      extraPostActions.clearForm();
    }
  }, [actionVariant, extraPostActions]);

  const handleChangeNumber = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const { name, value, max } = e.target;

    if (Number.isNaN(+value) || (max && +value > Number(max))) return;

    extraPostActions.setField({
      key: name as keyof ExtraNewPostSchema,
      value: +value,
    });
  };

  const onChangeExtraType = (value: ExtraTypesEnum) => {
    extraPostActions.setField({ key: 'type', value });
  };

  const addRatesAndServices = () => {
    const tempId = nanoid();
    extraPostActions.setField({
      key: 'ratesAndServices',
      value: {
        ...formFields.ratesAndServices,
        [tempId]: { name: '', price: 0, image: undefined },
      },
    });
    setIsVisibleExtra(true);
  };

  const onRateAndServiceChange = (
    id: string,
    fieldName: string,
    value: string | number,
  ) => {
    if (!formFields.ratesAndServices) return;

    extraPostActions.setField({
      key: 'ratesAndServices',
      value: {
        ...formFields.ratesAndServices,
        [id]: { ...formFields.ratesAndServices[id], [fieldName]: value },
      },
    });
  };

  const onChangeExtraImages = (
    e: React.ChangeEvent<HTMLInputElement>,
    id: string,
  ) => {
    const { files } = e.target;
    if (files && files[0]) {
      setExtraImages((prev) => ({
        ...prev,
        [id]: files[0],
      }));
    }
  };

  const onRemoveExtraImage = (key: string) => {
    if (!formFields.ratesAndServices) return;

    extraPostActions.setField({
      key: 'ratesAndServices',
      value: {
        ...formFields.ratesAndServices,
        [key]: {
          ...formFields.ratesAndServices[key],
          image: undefined,
        },
      },
    });

    setExtraImages((prev) => {
      if (!prev) return null;
      const updated = { ...prev };
      delete updated[key];
      return updated;
    });
  };

  const onRateAndServiceDelete = async (id: string) => {
    const rate = formFields.ratesAndServices?.[id];
    if (!rate) return;

    const realRateId = rate.id;
    const keyImage = rate.image;

    if (realRateId && keyImage && postId !== undefined) {
      try {
        const response = await deleteRates({
          keyImage,
          postId,
          ratesId: realRateId,
        }).unwrap();
        console.log('Тариф успешно удален с сервера', response);
      } catch (error) {
        console.error('Ошибка при удалении тарифа с сервера:', error);
        dispatch(
          addNotification({
            message: 'Не удалось удалить тариф',
            styles: 'ERROR',
          }),
        );
        return;
      }
    }

    // Убедимся, что ratesAndServices определён перед Object.entries
    if (!formFields.ratesAndServices) return;

    const filteredFormFields = Object.entries(
      formFields.ratesAndServices,
    ).filter(([key]) => key !== id);

    extraPostActions.setField({
      key: 'ratesAndServices',
      value: Object.fromEntries(filteredFormFields),
    });

    if (extraImages) {
      const filteredImages = Object.entries(extraImages).filter(
        ([key]) => key !== id,
      );
      setExtraImages(Object.fromEntries(filteredImages));
    }
  };

  const prepareRatesAndServices = () => {
    if (!formFields.ratesAndServices) {
      return { updatedRates: [], tempIdMap: {} };
    }

    const updatedRates = Object.entries(formFields.ratesAndServices).map(
      ([tempId, rate]) => {
        const previousImage = initialRatesAndServices?.[tempId]?.image;

        return {
          ...rate,
          tempId,
          image: previousImage && !extraImages?.[tempId] ? previousImage : null,
        };
      },
    );

    const tempIdMap = Object.fromEntries(
      Object.entries(formFields.ratesAndServices),
    );

    return {
      updatedRates,
      tempIdMap,
    };
  };

  const filterRatesAndServices = (rates) => {
    const ratesWithId = rates.filter((rate) => rate.id);
    const ratesWithoutId = rates.filter((rate) => !rate.id);
    return { ratesWithId, ratesWithoutId };
  };

  const onExtraCreated = async () => {
    if (postId === undefined) {
      console.error('postId is undefined');
      dispatch(
        addNotification({
          message: 'Ошибка',
          styles: 'ERROR',
        }),
      );
      return;
    }
    const { updatedRates } = prepareRatesAndServices();

    const { ratesWithId, ratesWithoutId } =
      filterRatesAndServices(updatedRates);

    const sanitazedRatesWithId = ratesWithId.map((rate) => {
      const { tempId, ...sanitizedRate } = rate;
      return sanitizedRate;
    });

    const sanitazedRatesWithoutId = ratesWithoutId.map((rate) => {
      const { tempId, ...sanitizedRate } = rate;
      return sanitizedRate;
    });

    try {
      const tempToRealIdMap = new Map();

      if (ratesWithoutId.length > 0) {
        const addRatesRes = await addRates({
          ratesAndServices: sanitazedRatesWithoutId,
          id: postId,
        }).unwrap();

        ratesWithoutId.forEach((rate, index) => {
          const realId = addRatesRes[index];
          const tempId = rate.tempId;
          if (tempId) {
            tempToRealIdMap.set(tempId, realId);
          }
        });
      }

      if (ratesWithId.length > 0) {
        const updateRatesRes = await updateRates({
          ratesAndServices: sanitazedRatesWithId,
          postId: postId,
        }).unwrap();

        ratesWithId.forEach((rate) => {
          const tempId = rate.tempId;
          tempToRealIdMap.set(tempId, rate.id);
        });
      }

      if (updateRates.length === 0) {
        if (actionVariant === 'edit') {
          dispatch(
            addNotification({
              message: 'Дополнительные условия отредактированы',
              styles: 'SUCCESS',
            }),
          );
        } else {
          dispatch(
            addNotification({
              message: 'Дополнительные условия добавлены',
              styles: 'SUCCESS',
            }),
          );
        }
        extraPostActions.clearForm();
        newPostActions.clearForm();
        onSuccess();
      }

      if (extraImages && Object.keys(extraImages).length > 0) {
        const formData = new FormData();
        formData.append('id', postId.toString());

        Object.keys(extraImages).forEach((tempId) => {
          const realId = tempToRealIdMap.get(tempId);
          if (realId) {
            formData.append(`${realId}`, extraImages[tempId]);
          }
        });

        uploadImagesToRates(formData)
          .unwrap()
          .then((res) => {
            console.log('Successfully uploaded images to rates');
            extraPostActions.clearForm();
            newPostActions.clearForm();
            if (actionVariant === 'edit') {
              dispatch(
                addNotification({
                  message: 'Дополнительные условия отредактированы',
                  styles: 'SUCCESS',
                }),
              );
            } else {
              dispatch(
                addNotification({
                  message: 'Дополнительные условия добавлены',
                  styles: 'SUCCESS',
                }),
              );
            }
            onSuccess();
            return res;
          })
          .catch((err) => {
            if (err.data === 'Successfully') {
              console.log('Successfully uploaded images to rates');
              extraPostActions.clearForm();
              newPostActions.clearForm();
              if (actionVariant === 'edit') {
                dispatch(
                  addNotification({
                    message: 'Дополнительные условия отредактированы',
                    styles: 'SUCCESS',
                  }),
                );
              } else {
                dispatch(
                  addNotification({
                    message: 'Дополнительные условия добавлены',
                    styles: 'SUCCESS',
                  }),
                );
              }
              onSuccess();
            }
          });
      } else {
        if (actionVariant === 'edit') {
          dispatch(
            addNotification({
              message: 'Дополнительные условия отредактированы',
              styles: 'SUCCESS',
            }),
          );
        } else {
          dispatch(
            addNotification({
              message: 'Дополнительные условия добавлены',
              styles: 'SUCCESS',
            }),
          );
        }
        extraPostActions.clearForm();
        newPostActions.clearForm();
        onSuccess();
      }
    } catch (error) {
      extraPostActions.clearForm();
      newPostActions.clearForm();
      if (actionVariant === 'edit') {
        dispatch(
          addNotification({
            message: 'Не удалось отредактировать дополнительные условия',
            styles: 'ERROR',
          }),
        );
      } else {
        dispatch(
          addNotification({
            message: 'Не удалось добавить дополнительные условия',
            styles: 'ERROR',
          }),
        );
      }
      onSuccess();
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (typeof postId !== 'number') {
      dispatch(addNotification({ message: 'Ошибка', styles: 'ERROR' }));
      return;
    }
    const conditions: PerformerConditionsType = {
      additionalPrice: formFields.additionalPrice,
      askForTheAddress:
        deliveryType === 'NO_DELIVERY' ? false : formFields.askForTheAddress,
      askTheDuration:
        postType === 'PRODUCT' ? false : formFields.askTheDuration,
      askTheNumberOfPeople:
        paymentType !== 'PEOPLE' ? false : formFields.askTheNumberOfPeople,
      radius: formFields.radius,
      maxPerson: formFields.maxPerson,
      minPerson: formFields.minPerson,
      maxTime: formFields.maxTime,
      minTime: formFields.minTime,
    };

    const extra: PerformerExtraType = {
      type: formFields.type,
      title: formFields.title,
    };

    addConditions({ conditions, id: postId })
      .unwrap()
      .then((res) => {
        console.log('Successfully add conditions');
        return res;
      })
      .catch((err) => {
        if (err.data === 'Successfully') {
          console.log('Successfully add conditions');
        } else {
          extraPostActions.clearForm();
          newPostActions.clearForm();
          dispatch(
            addNotification({
              message: 'Не удалось добавить дополнительные условия',
              styles: 'ERROR',
            }),
          );
          onSuccess();
        }
      });

    const { updatedRates } = prepareRatesAndServices();

    if (updatedRates.length === 0) {
      extraPostActions.clearForm();
      newPostActions.clearForm();
      dispatch(
        addNotification({
          message: 'Дополнительные условия добавлены',
          styles: 'SUCCESS',
        }),
      );
      onSuccess();
      return;
    } else {
      if (actionVariant === 'edit' && extraId) {
        if (typeof extraId !== 'number') {
          dispatch(
            addNotification({
              message: 'Ошибка: не указан ID доп. условий',
              styles: 'ERROR',
            }),
          );
          return;
        }

        const updateExtraArg = {
          extra: {
            type: formFields.type,
            title: formFields.title,
          },
          id: extraId,
        };
        updateExtra({ ...updateExtraArg, postId: postId })
          .unwrap()
          .then((res) => {
            console.log('Successfully add extra');
            onExtraCreated();
            return res;
          })
          .catch((err) => {
            if (err.data === 'Successfully') {
              console.log('Successfully add extra');
              onExtraCreated();
            } else {
              extraPostActions.clearForm();
              newPostActions.clearForm();
              dispatch(
                addNotification({
                  message: 'Не удалось добавить дополнительные условия',
                  styles: 'ERROR',
                }),
              );
            }
          });
      } else {
        addExtra({ extra, id: postId })
          .unwrap()
          .then((res) => {
            console.log('Successfully add extra');
            onExtraCreated();
            return res;
          })
          .catch((err) => {
            if (err.data === 'Successfully') {
              console.log('Successfully add extra');
              onExtraCreated();
            } else {
              extraPostActions.clearForm();
              newPostActions.clearForm();
              dispatch(
                addNotification({
                  message: 'Не удалось добавить дополнительные условия',
                  styles: 'ERROR',
                }),
              );
              onSuccess();
            }
          });
      }
    }
  };

  const needRadius = () => {
    if (deliveryType === 'FIXED_PLUS_FIXED') return true;
    if (deliveryType === 'FREE_LIMITED_KILOMETER') return true;
    if (deliveryType === 'FREE_LIMITED_FIXED') return true;

    return false;
  };

  if (
    isAddConditionsLoading ||
    isAddExtraLoading ||
    isAddRatesLoading ||
    isUpdateExtraLoading ||
    isUpdateRatesLoading
  ) {
    return <LoaderSmall />;
  }

  return (
    <div className="animate-fadein p-6 flex flex-col items-center w-full bg-white rounded-iqXS">
      <h3 className="subtitle font-bold mb-6 text-iqPurple">
        Добавление дополнительных условий
      </h3>
      <form
        action=""
        onSubmit={onSubmit}
        className="flex flex-col items-start w-full"
      >
        <h3 className="boldText my-6">Дополнительные сведения</h3>
        {postType !== 'PRODUCT' && (
          <>
            <Input
              label="Минимальное время (в часах):"
              placeholder="1"
              name="minTime"
              min={0}
              step={0.5}
              max={100}
              value={formFields.minTime}
              onChange={handleChangeNumber}
            />
            <Input
              label="Максимальное время (в часах):"
              placeholder="1"
              name="maxTime"
              min={0}
              step={0.5}
              max={100}
              value={formFields.maxTime}
              onChange={handleChangeNumber}
            />
          </>
        )}
        {paymentType === 'PEOPLE' && (
          <>
            <Input
              label="Минимальное количество человек:"
              placeholder="1"
              name="minPerson"
              min={0}
              step={1}
              max={100}
              value={formFields.minPerson}
              onChange={handleChangeNumber}
            />
            <Input
              label="Максимальное количество человек:"
              placeholder="1"
              name="maxPerson"
              min={0}
              step={1}
              max={100}
              value={formFields.maxPerson}
              onChange={handleChangeNumber}
            />
          </>
        )}
        {needRadius() && (
          <Input
            placeholder="радиус доставки (км)"
            name="radius"
            label="Радиус доставки (км):"
            value={formFields.radius ?? ''}
            onChange={handleChangeNumber}
          />
        )}

        {paymentType === 'HOURS_AND_FIX' && (
          <Input
            label="Дополнительная цена за час:"
            placeholder="цена за час в рублях"
            name="additionalPrice"
            value={formFields.additionalPrice}
            onChange={handleChangeNumber}
          />
        )}
        {(Object.values(initialRatesAndServices ?? {}).length > 0 ||
          isVisibleExtra) && (
          <>
            <h3 className="boldText my-6">Тарифы и услуги*</h3>
            <p className="smallText mb-2 text-iqGray">
              *Если выбираете &quot;Возможно выбрать один из вариантов&quot;,
              добавляются тарифы
            </p>
            <p className="smallText mb-4 text-iqGray">
              *Если выбираете &quot;Возможно выбрать несколько вариантов&quot;,
              добавляются услуги
            </p>
            <Select
              name="type"
              label="Вариант тарифа или услуги"
              value={formFields.type}
              options={extraTypeOptions}
              onChange={onChangeExtraType}
            />
          </>
        )}
        {Object.keys(formFields.ratesAndServices ?? {}).map((key) => (
          <div key={key} className="flex flex-col gap-y-2 animate-fadein">
            {formFields.ratesAndServices?.[key]?.image && (
              <div
                key={`image-${formFields.ratesAndServices[key].id}`}
                className="relative w-[130px] flex gap-x-1 animate-fadein"
              >
                <Image
                  alt="current post image"
                  width={100}
                  height={100}
                  src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${formFields.ratesAndServices[key].image}`}
                  className="pointer-events-none"
                  placeholder="blur"
                  blurDataURL={fallbackBase64Img}
                />
                <CloseIcon
                  width={18}
                  height={18}
                  className="absolute text-iqGray cursor-pointer hover:fill-iqDarkGray h-[18px] w-[18px] top-[2px] right-[8px] z-50"
                  onClick={() => onRemoveExtraImage(key)}
                />
              </div>
            )}
            <div className="relative animate-fadein flex gap-x-2 items-center w-full">
              <Input
                key={`name${key}`}
                label="Название тарифа (услуги):"
                placeholder="Название тарифа (услуги)"
                name={`name${key}`}
                value={formFields.ratesAndServices?.[key]?.name ?? ''}
                onChange={(e) =>
                  onRateAndServiceChange(key, 'name', e.target.value)
                }
              />
              <Input
                key={`price${key}`}
                label="*Цена:"
                placeholder="цена (цифрами)"
                name={`price${key}`}
                min={0}
                type="number"
                value={formFields.ratesAndServices?.[key]?.price ?? ''}
                onChange={(e) =>
                  onRateAndServiceChange(key, 'price', e.target.value)
                }
              />
              <CloseIcon
                onClick={() => onRateAndServiceDelete(key)}
                width={18}
                height={18}
                className="absolute text-iqGray cursor-pointer hover:fill-iqDarkGray h-[18px] w-[18px] top-2 -right-6 z-50"
              />
            </div>
            <span className="smallText text-iqGray">
              **Цена базового тарифа должна совпадать с изначальной ценой
              объявления ({postPrice})
            </span>
            <Input
              key={key}
              placeholder="название"
              type="file"
              id={key}
              accept="image/*,.jpg,.jpeg,.png,.web"
              name="title"
              label="Фото для тарифа (не более 10Mb):"
              onChange={(e) => onChangeExtraImages(e, key)}
            />
          </div>
        ))}
        <Button
          type="button"
          style="FANCY"
          onClick={addRatesAndServices}
          title="Добавить тариф (услугу)"
          className="self-end mb-4"
        />
        <Button
          type="submit"
          style="FANCY"
          title="Сохранить дополнительные условия"
          className="self-center"
        />
      </form>
    </div>
  );
};
