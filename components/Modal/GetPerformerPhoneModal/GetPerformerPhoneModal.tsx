import { DeviceMobileIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleModalOn } from "../../../store/Modal/modalSlice";
import { AppState } from "../../../store/store";
import PrimaryBtn from "../../UI/Buttons/PrimaryBtn";
import ModalHeader from "../Components/ModalHeader";
import ModalWrapper from "../Components/ModalWrapper";

const GetPerformerPhoneModal = () => {
  const { t } = useTranslation("modals");
  const currentPost = useSelector((state: AppState) => state.postById.postData);
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const [phoneValue, setPhoneValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(true);
  if (!currentPost) {
    return <></>;
  }

  const handleFetchFreePhone = async () => {
    try {
      setLoading(true);
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/getPhone?postId=${currentPost.id}&performerId=${currentPost.performerId}`,
        {
          credentials: "include",
        }
      );
      if (res.ok) {
        const data = await res.text();
        setShowSkeleton(false);
        setPhoneValue(data);
      }
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  };

  const handleLogin = () => {
    dispatch(toggleModalOn("LOGIN"));
  };

  //todo : add getting a paid phone
  return (
    <ModalWrapper shouldBeWide={true}>
      <ModalHeader title={t("get-phone")}>
        <DeviceMobileIcon className="hidden md:block h-7 w-7 ml-2" />
      </ModalHeader>

      {isLoggedIn ? (
        <div>
          <div className="w-full pb-6 h-auto flex flex-col space-y-5 items-center justify-center ">
            <div
              className={`h-12 w-64 bg-slate-100 ${
                showSkeleton ? "text-slate-500/80 select-none" : ""
              } rounded-md flex items-center justify-center`}
            >
              {showSkeleton ? "+ * (***) ***-**-**" : ""}
              {phoneValue && !showSkeleton && (
                <a className="animate-fadein" href={`tel:${phoneValue}`}>
                  {phoneValue}
                </a>
              )}
            </div>
            <div className="w-fit">
              <PrimaryBtn
                loading={loading}
                handleClick={handleFetchFreePhone}
                title={t("show-phone")}
              />
            </div>
          </div>
          <div className="w-full pt-4 h-auto mx-6 border-t">
            <div className="w-full text-left mb-2 font-medium">
              {t("attention")}:
            </div>
            <div className="w-full text-left text-sm leading-6 text-slate-800">
              {t("get-phone-notice")}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="w-full h-auto bg-slate-50 rounded-lg flex flex-col p-4 md:p-8 items-center justify-center min-h-[240px]">
            <div>{t("log-in-to-continue")}</div>
            <button onClick={handleLogin} className="btn-primary mt-4">
              {t("log-in")}
            </button>
          </div>
        </>
      )}
    </ModalWrapper>
  );
};

export default GetPerformerPhoneModal;
