import { useFormikContext } from 'formik';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useGetPostByIdQuery } from '../../../../../store/api/iqmApi';
import { setRouteDistance } from '../../../../../store/Geolocation/geolocationSlice';

import { AppState, useAppDispatch } from '../../../../../store/store';

import { useUserCoords } from '../../../../YandexMap/model/selectors/getUserCoords';

import { LocalesEnum } from '../../../LanguageAndLocation/LanguageSelection';
import NewAddresInputs from './NewAddresInputs';
import { OrderFormValuesType } from '../ConfirmationForm/ConfirmationForm';

import { MapLocation } from '@googlemaps/MapLocation';

import styles from './styles.module.scss';
import { DELIVERY_TYPE_ENUM } from '@common/enums';

const AddressForm = () => {
  const locale = useRouter().locale;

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
          <MapLocation
            className={styles.mapLocation}
            defaultCenter={{
              lat: defaultCoords.latitude,
              lng: defaultCoords.longitude,
            }}
            markerPosition={{
              lat: defaultCoords.latitude,
              lng: defaultCoords.longitude,
            }}
            defaultZoom={14}
          />

          <div className="w-full h-auto flex text-sm">
            {postData.deliveryType === DELIVERY_TYPE_ENUM.NONE && (
              <div className="my-3">
                <div className="w-full text-left mb-2 text">
                  Услуга оказывается по адресу, обозначенному маркером:
                </div>
                <div className="w-full text-justify text">
                  {postData.address}
                </div>
              </div>
            )}
            {postData.deliveryType !== DELIVERY_TYPE_ENUM.NONE &&
              postData.address && (
                <div className="my-3 flex w-full">
                  <div className="smallText w-1/4 shrink-0">Выезд из:</div>
                  <div className="w-full text-right smallText">
                    {postData.address}
                  </div>
                </div>
              )}
          </div>
          {postData.conditions?.askForTheAddress && (
            <div className="w-full flex flex-col items-start">
              <NewAddresInputs
                setAddresses={setAddresses}
                addresses={addresses}
                type={'POINT'}
              />
            </div>
          )}
        </>
      )}
    </>
  );
};

export default AddressForm;
