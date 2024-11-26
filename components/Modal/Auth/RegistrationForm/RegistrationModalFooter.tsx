import { useFormikContext } from "formik";
import { useTranslation } from "next-i18next";
import React from "react";
import { useDispatch } from "react-redux";
import { toggleModalOn } from "../../../../store/Modal/modalSlice";
import PrimaryBtn from "../../../UI/Buttons/PrimaryBtn";
import ModalFooter from "../../Components/ModalFooter";

const RegistrationModalFooter = () => {
  const { t } = useTranslation("modals");
  const dispatch = useDispatch();
  const { isSubmitting, isValid } = useFormikContext();
  return (
    <ModalFooter>
      <PrimaryBtn
        title={t("register")}
        disabled={!isValid}
        type="submit"
        loading={isSubmitting}
      />

      <div
        className={`flex justify-center text-sm text-slate-500 mb-3 mt-4 border-t pt-3 `}
      >
        <span className={``}>{t("already-registered")}?</span>
      </div>
      <div className={`flex justify-center text-sky-500 mb-4 font-medium`}>
        <span
          onClick={() => {
            dispatch(toggleModalOn("LOGIN"));
          }}
          className={`cursor-pointer text-base`}
        >
          {t("log-in")}
        </span>
      </div>
    </ModalFooter>
  );
};

export default RegistrationModalFooter;
