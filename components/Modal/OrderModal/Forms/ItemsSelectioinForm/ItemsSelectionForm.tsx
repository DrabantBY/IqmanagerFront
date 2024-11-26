import { Field } from "formik";
import { useTranslation } from "next-i18next";
import React from "react";
import CustomFormikInputField from "../../../Formik/Fields/CustomFormikInputField";

const ItemsSelectionForm = () => {
  const { t } = useTranslation("modals");
  return (
    <>
      <Field
        name="items.numItems"
        label={t("items-quantity")}
        component={CustomFormikInputField}
      />
    </>
  );
};

export default ItemsSelectionForm;
