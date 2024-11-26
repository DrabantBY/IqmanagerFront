import { useFormikContext } from "formik";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useGetPostByIdQuery } from "../../../../../store/api/iqmApi";
import {
  DeliveryTypes,
  PostTypes,
} from "../../../../../store/Posts/postByIdSlice";
import { AppState } from "../../../../../store/store";
import GoogleMap from "../../../../GoogleMap/GoogleMap";
import { LocalesEnum } from "../../../LanguageAndLocation/LanguageSelection";
import NewAddresInputs from "./NewAddresInputs";

const AddressForm = () => {
  const locale = useRouter().locale;
  const { t } = useTranslation("modals");

  const defaultAddress = "Москва, Россия";
  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
  const {
    data: postData,
    isLoading,
    error,
  } = useGetPostByIdQuery({
    id: selectedEvent.id,
    language: locale as LocalesEnum,
  });

  const { setFieldValue, values } = useFormikContext();

  const [addresses, setAddresses] = useState<string[]>(() => {
    return values["address"];
  });

  useEffect(() => {
    if (addresses !== values["address"]) {
      setFieldValue("address", addresses);
    }
  }, [addresses, setFieldValue, values]);
  console.log("rerender");

  return (
    <>
      {postData && (
        <>
          <div className="w-full min-h-[400px] rounded-md overflow-hidden">
            <GoogleMap
              origin={postData.address ? postData.address : defaultAddress}
              addresses={[
                postData.address ? postData.address : defaultAddress,
                ...addresses,
              ]}
              mode={
                postData.address &&
                postData.deliveryType === DeliveryTypes.NO_DELIVERY
                  ? "POINT"
                  : "ROUTE"
              }
            />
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
                <div className="w-full text-left mb-2">
                  {t("service-on-place")}
                </div>
                <div className=" w-full text-justify font-medium">
                  {postData.address}
                </div>
              </div>
            )}
            {postData.deliveryType !== DeliveryTypes.NO_DELIVERY &&
              postData.address && (
                <div className="my-3 flex w-full">
                  <div className=" text-left w-1/4 shrink-0">
                    {t("delivery-starting-point")}:
                  </div>
                  <div className="w-full text-right  font-medium">
                    {postData.address}
                  </div>
                </div>
              )}
          </div>
          {postData.conditions.askForTheAddress && (
            <div className="w-full flex flex-col items-start">
              <div className="text-sm mb-3">{t("your-address")}:</div>
              <NewAddresInputs
                setAddresses={setAddresses}
                addresses={addresses}
                type={
                  postData.postType === PostTypes.TRANSPORT ? "ROUTE" : "POINT"
                }
              />
            </div>
          )}
        </>
      )}
    </>
  );
};

export default AddressForm;
