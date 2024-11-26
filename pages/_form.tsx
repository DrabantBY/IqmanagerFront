import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import React from "react";
import { useDispatch } from "react-redux";
import { toggleModalOn } from "../store/Modal/modalSlice";
export const getStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale as string, [
      "common",
      "header",
      "footer",
      "sidebar",
      "modals",
    ])),
  },
});
const Form = () => {
  const dispatch = useDispatch();
  return (
    <div>
      <button
        onClick={() => dispatch(toggleModalOn("PERFORMER_DATA"))}
        className="btn-primary"
      >
        open form
      </button>
    </div>
  );
};

export default Form;
