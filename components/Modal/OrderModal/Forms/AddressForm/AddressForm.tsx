import { useFormikContext } from 'formik';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DEFAULT_ADDRESS } from '../../../../../consts/ymaps';
import { useGetPostByIdQuery } from '../../../../../store/api/iqmApi';
import { setRouteDistance } from '../../../../../store/Geolocation/geolocationSlice';
// import { addNotification } from '../../../../../store/Notifications/notificationsSlice';
import { DeliveryTypes } from '../../../../../store/Posts/postByIdSlice';
import { AppState, useAppDispatch } from '../../../../../store/store';
// import { getGeoCoordsByAdress } from '../../../../../utils/getGeoCoordsByAdress/getGeoCoordsByAdress';
// import GoogleMap from '../../../../GoogleMap/GoogleMap';
// import { useFetchPointCoords } from '../../../../GoogleMap/useFetchPointCoords';
import { useUserCoords } from '../../../../YandexMap/model/selectors/getUserCoords';
import { YandexMap } from '../../../../YandexMap/YandexMap';
import { LocalesEnum } from '../../../LanguageAndLocation/LanguageSelection';
import NewAddresInputs from './NewAddresInputs';
import { OrderFormValuesType } from '../ConfirmationForm/ConfirmationForm';

const AddressForm = () => {
  const locale = useRouter().locale;
  const { t } = useTranslation('modals');
  const dispatch = useAppDispatch();

  const selectedEventID = useSelector(
    (state: AppState) => state.selectedEvent.id,
  );

  const { data: postData } = useGetPostByIdQuery(
    {
      id: selectedEventID ?? 0,
      language: locale as LocalesEnum,
    },
    { skip: !selectedEventID },
  );

  useEffect(() => {
    dispatch(setRouteDistance(0));
  }, [dispatch]);

  const { setFieldValue, values } = useFormikContext<OrderFormValuesType>();

  const [addresses, setAddresses] = useState<string[]>(
    () => values.address ?? [],
  );

  // const [defaultCoords, setDefaultCoords] = useState<{ lat: number; lng: number }>(null);
  const { coordinates: defaultCoords } = useUserCoords();

  // useEffect(() => {
  //   let isMounted = true;
  //   async function fetchData() {
  //     const res = await getGeoCoordsByAdress(DEFAULT_ADDRESS);
  //     if (isMounted) {
  //       setDefaultCoords(res);
  //     }
  //   }

  //   fetchData();
  //   return () => {
  //     isMounted = false;
  //   };
  // }, []);

  useEffect(() => {
    if (addresses !== values['address']) {
      setFieldValue('address', addresses);
    }
  }, [addresses, setFieldValue, values]);

  return (
    <>
      {postData && (
        <>
          <div className="w-full min-h-[400px] rounded-md overflow-hidden">
            {defaultCoords && (
              <YandexMap
                defaultCoords={defaultCoords}
                origin={postData.address ? postData.address : DEFAULT_ADDRESS}
                addresses={[
                  postData.address ? postData.address : DEFAULT_ADDRESS,
                  ...addresses,
                ]}
                mode={
                  postData.address &&
                  postData.deliveryType === DeliveryTypes.NO_DELIVERY
                    ? 'POINT'
                    : 'ROUTE'
                }
              />
            )}
            {/* <GoogleMap
              origin={postData.address ? postData.address : defaultAddress}
              addresses={[
                postData.address ? postData.address : defaultAddress,
                ...addresses,
              ]}
              mode={
                postData.address &&
                postData.deliveryType === DeliveryTypes.NO_DELIVERY
                  ? 'POINT'
                  : 'ROUTE'
              }
            /> */}
            {/* <YandexMap
          origin={postData.address ? postData.address : defaultAddress}
          route={selectedEvent.address}
          mode={
            postData.postType === PostTypes.TRANSPORT ||
            postData.conditions.askForTheAddress
              ? "ROUTE"
              : "POINT"
          }
        /> */}
          </div>
          <div className="w-full h-auto flex text-sm">
            {postData.deliveryType === DeliveryTypes.NO_DELIVERY && (
              <div className="my-3">
                <div className="w-full text-left mb-2 text">
                  {t('service-on-place')}
                </div>
                <div className="w-full text-justify text">
                  {postData.address}
                </div>
              </div>
            )}
            {postData.deliveryType !== DeliveryTypes.NO_DELIVERY &&
              postData.address && (
                <div className="my-3 flex w-full">
                  <div className="smallText w-1/4 shrink-0">
                    {t('delivery-starting-point')}:
                  </div>
                  <div className="w-full text-right smallText">
                    {postData.address}
                  </div>
                </div>
              )}
          </div>
          {postData.conditions?.askForTheAddress && (
            <div className="w-full flex flex-col items-start">
              <div className="text mb-3">{t('your-address')}:</div>
              <NewAddresInputs
                setAddresses={setAddresses}
                addresses={addresses}
                type={'POINT'}
                // type={
                //   postData.postType === PostTypes.TRANSPORT ? 'ROUTE' : 'POINT'
                // }
              />
            </div>
          )}
        </>
      )}
    </>
  );
};

export default AddressForm;
