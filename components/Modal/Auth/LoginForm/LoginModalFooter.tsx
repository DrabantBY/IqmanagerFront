import { useFormikContext } from "formik";
import { useTranslation } from "next-i18next";
import React from "react";
import { useDispatch } from "react-redux";
import { toggleModalOn } from "../../../../store/Modal/modalSlice";
import PrimaryBtn from "../../../UI/Buttons/PrimaryBtn";
import ModalFooter from "../../Components/ModalFooter";

const LoginModalFooter = () => {
  const { setTouched, isValid, isSubmitting } = useFormikContext();
  const { t } = useTranslation("modals");
  const dispatch = useDispatch();
  return (
    <ModalFooter>
      <div
        onClick={() => {
          setTouched({ phone: true, password: true });
        }}
        className={`flex mb-3 text-sm`}
      >
        <PrimaryBtn
          disabled={!isValid}
          type="submit"
          title={t("log-in")}
          loading={isSubmitting}
          // success={loginSuccess}
        />
      </div>
      <div
        onClick={() => {
          dispatch(toggleModalOn("RESET_PASSWORD"));
        }}
        className={`flex text-sm justify-center text-sky-500 hover:text-sky-600  mb-4`}
      >
        <span className={`cursor-pointer `}>{t("forgot-your-password")}?</span>
      </div>
      <div className="border-b border-slate-300 w-full mb-3" />

      <div className={`flex text-sm justify-center text-slate-500 mb-3 `}>
        {t("not-registered")}?
      </div>
      <div className={`flex justify-center text-sky-500 hover:text-sky-600`}>
        <span
          onClick={() => {
            dispatch(toggleModalOn("REGISTER"));
          }}
          className={`cursor-pointer`}
        >
          {t("register")}
        </span>
      </div>
    </ModalFooter>
  );
};

export default LoginModalFooter;
