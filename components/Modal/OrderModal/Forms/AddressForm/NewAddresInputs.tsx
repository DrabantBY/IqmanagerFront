import { useTranslation } from 'next-i18next';
import React, { useState } from 'react';
// import { useDispatch } from 'react-redux';
// import { DEFAULT_ADDRESS } from '../../../../../consts/ymaps';
// import { addNotification } from '../../../../../store/Notifications/notificationsSlice';
// import { getGeocodeURL } from '../../../../../utils/getGeocodeURL';
// import { getGeoCoordsByAdress } from '../../../../../utils/getGeoCoordsByAdress/getGeoCoordsByAdress';
// import { GeocoderData } from '../../../../GoogleMap/useFetchPointCoords';
import Button from '../../../../UI/Buttons/Button';
// const key = process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;

const NewAddresInputs = ({
  addresses,
  setAddresses,
  type,
}: {
  addresses: string[];
  setAddresses: React.Dispatch<React.SetStateAction<string[]>>;
  type: 'ROUTE' | 'POINT';
}) => {
  // const dispatch = useDispatch();
  const { t } = useTranslation('modals');
  const [newAddress, setNewAddress] = useState('');

  const handleAddAddress = async () => {
    setAddresses([...addresses, newAddress]);
    setNewAddress('');
    
    // try {
    //   const formatNewAdress = newAddress.replaceAll(' ', '+');
    //   const res = await fetch(
    //     `https://maps.googleapis.com/maps/api/geocode/json?address=${newAddress}&key=${key}`,
    //   );

    //   const res = await fetch(`
    //     https://geocode-maps.yandex.ru/1.x/?apikey=560518e6-760b-41e8-9bc0-645b4e3a3e0b&geocode=${formatNewAdress}&format=json
    //   `);
    //   const res = await fetch(getGeocodeURL(newAddress));

    //   const data: GeocoderData = (await res.json()) as GeocoderData;
    //   const data = (await res.json());
    //   if (res.ok) {
    //     const coords = data.results.map((res) => {
    //       return {
    //         lat: res.geometry.location.lat,
    //         lng: res.geometry.location.lng,
    //       };
    //     })[0];
    //   if (res.ok) {
    //     const coords = data.response.GeoObjectCollection.featureMember.map((res) => {
    //         return {
    //           lat: res.GeoObject.Point.pos.split(' ')[1],
    //           lng: res.GeoObject.Point.pos.split(' ')[0],
    //         };
    //       },
    //     )[0];

    //   const coords = await getGeoCoordsByAdress(newAddress);

    //     if (coords) {
    //       setAddresses([...addresses, newAddress]);
    //       setNewAddress('');
    //     } else {
    //       dispatch(
    //         addNotification({
    //           message: t('add-address-fail'),
    //           styles: 'ERROR',
    //         }),
    //       );
    //     }
    // } catch (error) {
    //   dispatch(
    //     addNotification({
    //       message: t('add-address-fail'),
    //       styles: 'ERROR',
    //     }),
    //   );
    // }
  };

  const handleRemoveAddress = (index: number) => {
    const newAddresses = addresses
      .slice(0, index)
      .concat(addresses.slice(index + 1));
    setAddresses(newAddresses);
  };

  const points = type === 'POINT' ? [''] : [...addresses, ''];
  // console.log(points);
  return (
    <>
      {points.map((item, index) => (
        <div
          key={`address-input-field-${index}`}
          className="space-x-3 flex mb-3 w-full"
        >
          {index < addresses.length && (
            <>
              <input
                id="DISABLE_INPUT"
                value={type === 'ROUTE' ? item : addresses[0]}
                onChange={() => null}
                disabled={true}
                className="w-full h-10 border p-2 bg-slate-50/80 rounded"
              />
              <Button
                title={t('delete')}
                style="GHOST"
                type="button"
                // overwriteBtnStyle="w-fit"
                onClick={() => handleRemoveAddress(index)}
              />
            </>
          )}
          {index === addresses.length && (
            <>
              <input
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
                className="w-full h-10 border p-2 bg-iqBg rounded focus-within:outline-none focus-within:border-iqDarkGradientColor focus-within:ring-1 focus-within:ring-iqDarkGradientColor"
              />
              <Button
                title={t('add')}
                style="GHOST"
                type="button"
                onClick={handleAddAddress}
                overwriteBtnStyle="w-fit"
                disabled={newAddress.length < 1}
              />
            </>
          )}
        </div>
      ))}
    </>
  );
};

export default NewAddresInputs;
