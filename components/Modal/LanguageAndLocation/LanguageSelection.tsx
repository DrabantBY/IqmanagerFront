import { TranslateIcon } from "@heroicons/react/outline";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import useLocalStorage from "../../../hooks/useLocalStorage";
import { toggleModalOff } from "../../../store/Modal/modalSlice";
import ModalHeader from "../Components/ModalHeader";
import ModalWrapper from "../Components/ModalWrapper";

export type LSLanguageType = string;

export const useLSLanguage = () => {
  const [data, setData] = useLocalStorage<LSLanguageType>("lsLanguage", "");
  return [data, setData] as const;
};

const LanguageSelection = () => {
  const router = useRouter();
  const currentUrl = router.asPath;
  const [localLanguage, setLocalLanguage] = useLSLanguage();
  const dispatch = useDispatch();

  // console.log(navigator.language.split("-")[0]);
  const filteredLang = languages.filter(
    (lang) => lang.locale === navigator.language.split("-")[0]
  );
  console.log(filteredLang);

  return (
    <ModalWrapper shouldBeWide={true}>
      <ModalHeader title="Язык | Language">
        <TranslateIcon className="ml-2 h-7 w-7" />
      </ModalHeader>

      <div className="w-full h-24  mb-8 flex items-center justify-center space-x-4">
        <button
          onClick={() => {
            setLocalLanguage(
              languages.find((lang) => lang.locale === "ru").locale
            );
            dispatch(toggleModalOff());
            if (router.locale == "ru") {
              return;
            } else {
              router.push(`/ru${router.asPath}`);
            }
          }}
          className="btn-secondary px-6"
        >
          Русский
        </button>
        {filteredLang.length > 0 && filteredLang[0].locale !== LocalesEnum.ru && (
          <button
            onClick={() => {
              setLocalLanguage(filteredLang[0].locale);
              dispatch(toggleModalOff());
            }}
            className="btn-primary px-6"
          >
            <a href={`/${filteredLang[0].locale}${router.asPath}`}>
              {filteredLang.length > 0
                ? filteredLang[0].fullNameUTF8
                : "English"}
            </a>
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
        {languages.map((lang) => (
          <a
            key={`lang-option-${lang.fullNameUTF8}`}
            href={`/${lang.locale}${router.asPath}`}
            onClick={() => {
              setLocalLanguage(lang.locale);

              dispatch(toggleModalOff());
            }}
            className="bg-slate-100 h-full max-h-16 px-4 py-2 flex justify-start items-center group  rounded hover:bg-sky-500 cursor-pointer transition-colors duration-75 hover:text-white"
          >
            <span className="text-black/50 flex items-center justify-center min-w-[40px] h-full border-r  border-slate-300 pr-2 mr-2  group-hover:text-white transition-colors duration-75 ">
              {lang.locale}
            </span>{" "}
            {lang.fullNameUTF8}
          </a>
          // </Link>
        ))}
      </div>
    </ModalWrapper>
  );
};

export default LanguageSelection;

type LanguageType = {
  locale: LocalesEnum;
  fullNameUTF8: string;
};

export enum LocalesEnum {
  ar = "ar",
  az = "az",
  be = "be",
  bg = "bg",
  da = "da",
  de = "de",
  el = "el",
  en = "en",
  et = "et",
  fi = "fi",
  fr = "fr",
  ga = "ga",
  hr = "hr",
  hu = "hu",
  hy = "hy",
  it = "it",
  ja = "ja",
  kk = "kk",
  ky = "ky",
  lv = "lv",
  mo = "mo",
  mt = "mt",
  nl = "nl",
  pl = "pl",
  pt = "pt",
  ro = "ro",
  ru = "ru",
  sc = "sc",
  sk = "sk",
  sl = "sl",
  sv = "sv",
  tg = "tg",
  th = "th",
  tk = "tk",
  uk = "uk",
  uz = "uz",
  zh = "zh",
}
const languages: LanguageType[] = [
  {
    locale: "ar" as LocalesEnum,
    fullNameUTF8: "العربية",
  },
  {
    locale: "az" as LocalesEnum,
    fullNameUTF8: "Azərbaycanca / آذربايجان ",
  },
  {
    locale: "be" as LocalesEnum,
    fullNameUTF8: "Беларуская",
  },
  {
    locale: "bg" as LocalesEnum,
    fullNameUTF8: "Български",
  },
  {
    locale: "da" as LocalesEnum,
    fullNameUTF8: "Dansk",
  },
  {
    locale: "de" as LocalesEnum,
    fullNameUTF8: "Deutsch",
  },
  {
    locale: "el" as LocalesEnum,
    fullNameUTF8: "Ελληνικά",
  },
  {
    locale: "en" as LocalesEnum,
    fullNameUTF8: "English",
  },
  {
    locale: "et" as LocalesEnum,
    fullNameUTF8: "Eesti",
  },
  {
    locale: "fi" as LocalesEnum,
    fullNameUTF8: "Suomi",
  },
  {
    locale: "fr" as LocalesEnum,
    fullNameUTF8: "Français",
  },
  {
    locale: "ga" as LocalesEnum,
    fullNameUTF8: "Gaeilge",
  },
  {
    locale: "hr" as LocalesEnum,
    fullNameUTF8: "Hrvatski",
  },
  {
    locale: "hu" as LocalesEnum,
    fullNameUTF8: "Magyar",
  },
  {
    locale: "hy" as LocalesEnum,
    fullNameUTF8: "Հայերեն",
  },
  {
    locale: "it" as LocalesEnum,
    fullNameUTF8: "Italiano",
  },
  {
    locale: "ja" as LocalesEnum,
    fullNameUTF8: "日本語",
  },
  {
    locale: "kk" as LocalesEnum,
    fullNameUTF8: "Қазақша",
  },
  {
    locale: "ky" as LocalesEnum,
    fullNameUTF8: "Kırgızca / Кыргызча",
  },
  {
    locale: "lv" as LocalesEnum,
    fullNameUTF8: "Latviešu",
  },
  {
    locale: "mo" as LocalesEnum,
    fullNameUTF8: "Moldovenească",
  },
  {
    locale: "mt" as LocalesEnum,
    fullNameUTF8: "bil-Malti",
  },
  {
    locale: "nl" as LocalesEnum,
    fullNameUTF8: "Dutch",
  },
  {
    locale: "pl" as LocalesEnum,
    fullNameUTF8: "Polski",
  },
  {
    locale: "pt" as LocalesEnum,
    fullNameUTF8: "Português",
  },
  {
    locale: "ro" as LocalesEnum,
    fullNameUTF8: "Română",
  },
  {
    locale: "ru" as LocalesEnum,
    fullNameUTF8: "Русский",
  },
  {
    locale: "sc" as LocalesEnum,
    fullNameUTF8: "Česky",
  },
  {
    locale: "sk" as LocalesEnum,
    fullNameUTF8: "Slovenčina",
  },
  {
    locale: "sl" as LocalesEnum,
    fullNameUTF8: "Slovenščina",
  },
  {
    locale: "sv" as LocalesEnum,
    fullNameUTF8: "Svenska",
  },
  {
    locale: "tg" as LocalesEnum,
    fullNameUTF8: "Тоҷикӣ",
  },
  {
    locale: "th" as LocalesEnum,
    fullNameUTF8: "ไทย / Phasa Thai",
  },
  {
    locale: "tk" as LocalesEnum,
    fullNameUTF8: "Туркмен / تركمن ",
  },
  {
    locale: "uk" as LocalesEnum,
    fullNameUTF8: "Українська",
  },
  {
    locale: "uz" as LocalesEnum,
    fullNameUTF8: "Ўзбек",
  },
  {
    locale: "zh" as LocalesEnum,
    fullNameUTF8: "中文",
  },
];
