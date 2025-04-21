import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useCancelFormAction } from '../../../../hooks/useCancelAvatarDrawer';
import { useDeviceDetect } from '../../../../hooks/useDeviceDetect';
import { resetSelectedOrder } from '../../../../store/Orders/ordersSlice';
import { AppState } from '../../../../store/store';
import { useAvatarDrawerActions } from '../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import { mapDeliveryType } from '../../../NewPostForm/api/newPostFormApi';
import { mapOrderStatus } from '../../../PAGES/Backoffice/Sections/OrdersSection/model/utils/mapOrderStatus';
import { CloseIcon } from '../../../UI/Icons';
import ModalHeader from '../../Components/ModalHeader';
import ModalWrapper from '../../Components/ModalWrapper';
import Image from 'next/image';
import fallbackBase64Img from '../../../../utils/fallbackBase64Img';
import { CLIENT_SERVER_BASE } from '../../../../consts/url';

function PerformerOrderInfo() {
  const isMobile = useDeviceDetect();
  const { handleCancel } = useCancelFormAction();
  const SelectedOrder = useSelector(
    (state: AppState) => state.orders.selectedOrder,
  );
  const dispatch = useDispatch();

  const handleCancelModal = () => {
    handleCancel();
    dispatch(resetSelectedOrder());
  };

  if (!SelectedOrder) {
    return null;
  }

  return (
    <ModalWrapper shouldBeWide={false} styles="bg-white">
      {isMobile && (
        <CloseIcon
          onClick={handleCancelModal}
          className="absolute top-[20px] right-[20px] cursor-pointer"
          width={18}
          height={18}
          color="#CCCCCC"
        />
      )}
      <ModalHeader title={'Информация о заказе'} />
      <div className="p-4 rounded-lg w-full">
        <div className="space-y-4 flex flex-col w-full">
          <div className="flex  gap-5 text-sm">
            <strong>Название заказа:</strong>
            <span>{SelectedOrder.eventTitle}</span>
          </div>
          <div className="flex  gap-5 text-sm">
            <strong>Дата события:</strong>
            <span>
              {new Date(SelectedOrder.dateEvent).toLocaleDateString()}
            </span>
          </div>
          <div className="flex  gap-5 text-sm">
            <strong>Длительность:</strong>
            <span>{SelectedOrder.duration} часов</span>
          </div>
          <div className="flex  gap-5 text-sm">
            <strong>Клиент:</strong>
            <span>{SelectedOrder.fullNameClient}</span>
          </div>
          <div className="flex  gap-5 text-sm">
            <strong>Телефон клиента:</strong>
            <span>{SelectedOrder.phoneClient}</span>
          </div>
          <div className="flex  gap-5 text-sm">
            <strong>Адрес:</strong>
            <span>{SelectedOrder.address ?? 'Не указан'}</span>
          </div>
          <div className="flex  gap-5 text-sm">
            <strong>Тип доставки:</strong>
            <span>{mapDeliveryType[SelectedOrder.deliveryType]}</span>
          </div>
          <div className="flex  gap-5 text-sm">
            <strong>Статус заказа:</strong>
            <span>{mapOrderStatus(SelectedOrder.status)}</span>
          </div>
          <div className="flex  gap-5 text-sm">
            <strong>Оплата:</strong>
            <span>
              Осталось к оплате: {SelectedOrder.leftToPay}{' '}
              {SelectedOrder.currency}
            </span>
          </div>
          <div className="flex  gap-5 text-sm">
            <strong>Комментарий:</strong>
            <span>{SelectedOrder.comment ?? 'Отсутствует'}</span>
          </div>
          <div className="flex  gap-5 text-sm">
            <strong>Количество:</strong>
            <span>{SelectedOrder.quantity}</span>
          </div>
          <div className="flex  gap-5 text-sm">
            <strong>Количество людей:</strong>
            <span>{SelectedOrder.people}</span>
          </div>
          <div className="flex gap-5 text-sm flex-col">
            <strong>Тарифы / услуги:</strong>
            <ul>
              {SelectedOrder.extra?.length ? (
                SelectedOrder.extra.map((extraItem, index) => (
                  <li key={index}>
                    <div>
                      <h3 className="text-sm flex gap-2">
                        {index + 1}.{' '}
                        {extraItem.type === 'SELECT_SINGLE' ? (
                          <strong>Тариф</strong>
                        ) : (
                          <strong>Услуга</strong>
                        )}
                      </h3>
                      {extraItem.ratesAndServices?.map((rate, rateIndex) => (
                        <div key={rateIndex} className="flex gap-3">
                          <div className="flex flex-col text-sm">
                            <div className="flex gap-5 text-sm">
                              <strong>Наименование:</strong>
                              <span>{rate.name ?? 'Отсутствует'}</span>
                            </div>
                            <div className="flex gap-5 text-sm">
                              <strong>Цена:</strong>
                              <span>{rate.price ?? 'Отсутствует'} RUB</span>
                            </div>
                          </div>
                          {rate.image && (
                            <div className="relative w-[130px] flex gap-x-1 animate-fadein">
                              <Image
                                alt="current post image"
                                width={100}
                                height={100}
                                src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${rate.image}`}
                                className="pointer-events-none"
                                placeholder="blur"
                                blurDataURL={fallbackBase64Img}
                              />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </li>
                ))
              ) : (
                <span>Нет дополнительных услуг / тарифов</span>
              )}
            </ul>
          </div>
        </div>
      </div>
    </ModalWrapper>
  );
}

export default PerformerOrderInfo;
