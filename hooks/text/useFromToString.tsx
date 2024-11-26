import { useTranslation } from "next-i18next";

export const useFromToText = (
  min: string | undefined,
  max: string | undefined
) => {
  const { t } = useTranslation("common");

  if (min && max) {
    return t("number-from-to")
      .replace("###min###", min.toString())
      .replace("###max###", max.toString());
  } else {
    let str = "";
    if (min) {
      str += `${t("number-from")}`.replace("###number###", min.toString());
    }
    if (max) {
      str += ` ${t("number-to")}`.replace("###number###", max.toString());
    }
    return str;
  }
};
