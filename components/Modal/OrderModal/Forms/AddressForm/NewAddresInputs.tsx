import { useTranslation } from "next-i18next";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addNotification } from "../../../../../store/Notifications/notificationsSlice";
import { GeocoderData } from "../../../../GoogleMap/useFetchPointCoords";
const key = process.env.NEXT_PUBLIC_GOOGLE_MAP_API_KEY;

const NewAddresInputs = ({
  addresses,
  setAddresses,
  type,
}: {
  addresses: string[];
  setAddresses: React.Dispatch<React.SetStateAction<string[]>>;
  type: "ROUTE" | "POINT";
}) => {
  const dispatch = useDispatch();
  const { t } = useTranslation("modals");
  const [newAddress, setNewAddress] = useState("");
  const handleAddAddress = async () => {
    try {
      const res = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${newAddress}&key=${key}`
      );
      const data: GeocoderData = (await res.json()) as GeocoderData;
      if (res.ok) {
        const coords = data.results.map((res) => {
          return {
            lat: res.geometry.location.lat,
            lng: res.geometry.location.lng,
          };
        })[0];

        if (coords) {
          setAddresses([...addresses, newAddress]);
          setNewAddress("");
        } else {
          dispatch(
            addNotification({
              message: t("add-address-fail"),
              styles: "ERROR",
            })
          );
        }
      } else {
        dispatch(
          addNotification({
            message: t("add-address-fail"),
            styles: "ERROR",
          })
        );
      }
    } catch (error) {
      dispatch(
        addNotification({
          message: t("add-address-fail"),
          styles: "ERROR",
        })
      );
    }
  };

  const handleRemoveAddress = (index: number) => {
    const newAddresses = addresses
      .slice(0, index)
      .concat(addresses.slice(index + 1));
    setAddresses(newAddresses);
  };

  const points = type === "POINT" ? [""] : [...addresses, ""];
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
                value={type === "ROUTE" ? item : addresses[0]}
                onChange={() => null}
                disabled={true}
                className="w-full h-10 border p-2 bg-slate-50/80 rounded"
              />
              <button
                type="button"
                onClick={() => handleRemoveAddress(index)}
                className="btn-tertiary"
              >
                {t("delete")}
              </button>
            </>
          )}
          {index === addresses.length && (
            <>
              <input
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
                className="w-full h-10 border p-2 bg-white rounded"
              />
              <button
                type="button"
                onClick={handleAddAddress}
                className="btn-secondary"
                disabled={newAddress.length < 1}
              >
                {t("add")}
              </button>
            </>
          )}
        </div>
      ))}
    </>
  );
};

export default NewAddresInputs;
