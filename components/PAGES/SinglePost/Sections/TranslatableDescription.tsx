import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import useTranslatedValues, {
  shouldTranslateIntoRussian,
} from "../../../../hooks/useTranslatedValue";
import { LocalesEnum } from "../../../Modal/LanguageAndLocation/LanguageSelection";

interface Props {
  description: string;
}

const TranslatableDescription = ({ description }: Props) => {
  const { t } = useTranslation("singlepost");
  const router = useRouter();

  const { valuesMap, TranslationButton } = useTranslatedValues(
    [{ description: description }],
    router.locale as LocalesEnum,
    t("translate-verb")
  );

  return (
    <div className="flex self-start w-full h-auto flex-col  ">
      <div className="relative w-fit h-auto flex items-baseline">
        <h2 className="subheader font-medium mr-4">{t("description")} </h2>
        {TranslationButton}
      </div>
      <p className="text-justify  h-auto w-auto">{valuesMap["description"]}</p>
    </div>
  );
};

export default TranslatableDescription;
