// TRANSLATION ISSUES

import { useEffect, useState } from "react";
import { TranslateIcon } from "@heroicons/react/outline";
import LoaderAbsolute from "../components/UI/Loaders/LoaderAbsolute";
import { LocalesEnum } from "../components/Modal/LanguageAndLocation/LanguageSelection";
import { delay } from "../utils/delay";

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_TRANSLATE_API_KEY;

const TranslationButton = ({
  loading,
  text,
  onClick,
  shouldTranslate,
}: {
  loading: boolean;
  text: string;
  onClick: () => void;
  shouldTranslate: boolean;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      disabled={shouldTranslate ? false : true}
      style={{
        opacity: `${shouldTranslate ? "1" : "0"}`,
        pointerEvents: `${shouldTranslate ? "auto" : "none"}`,
        width: `calc(${text.length}ch + 1rem)`,
        filter: `${isHovered || loading ? "grayscale(0%)" : "grayscale(100%)"}`,
      }}
      onClick={() => onClick()}
      className=" grayscale border-none px-0 bg-transparent text-xs text-blue-500 flex justify-start items-center h-fit  relative"
    >
      {!loading ? (
        <div
          className="flex text-blue-500 items-center"
          style={{
            color: `rgb(59 130 246)`,
          }}
        >
          {text}
          <TranslateIcon className="h-5 animate-fadein w-5 ml-1 rounded" />
        </div>
      ) : (
        <>
          <div className="opacity-0 pointer-events-none">.</div>
          <LoaderAbsolute bgColor="" borderColor="border-slate-300" size="sm" />
        </>
      )}
    </button>
  );
};

const TranslateableSpan = ({
  text,
  targetLanguage,
  increaseLoadedValsCount,
  toggleTranslation,
}: {
  text: string;
  targetLanguage: LocalesEnum;
  increaseLoadedValsCount: () => void;
  toggleTranslation: boolean;
}) => {
  const [data, setData] = useState({
    original: text,
    translation: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchTranslation = async () => {
      setLoading(true);
      const maxDelay = 400;
      const startTime = new Date();
      const res = await fetch(
        `https://translation.googleapis.com/language/translate/v2?key=${apiKey}`,
        {
          method: "POST",
          body: JSON.stringify({
            q: text,
            // source: "ru",
            target: targetLanguage,
            format: "text",
          }),
        }
      );
      // delay for a smooth animation
      const fetchEndTime = new Date();
      if (Number(fetchEndTime) - Number(startTime) < 400) {
        await delay(maxDelay - (Number(fetchEndTime) - Number(startTime)));
      }
      if (res.ok) {
        const responseData: ITranslationResponse = await res.json();
        setData({
          ...data,
          translation: responseData.data.translations[0].translatedText,
        });
        setLoading(false);
        setError(false);
      } else {
        setError(true);
        setLoading(false);
      }
      increaseLoadedValsCount();
    };
    if (toggleTranslation && data.translation.length === 0 && !loading) {
      fetchTranslation();
    }
  }, [
    data,
    increaseLoadedValsCount,
    loading,
    targetLanguage,
    text,
    toggleTranslation,
  ]);
  return (
    <span className="relative w-full h-auto text-justify">
      {!error && toggleTranslation && data.translation.length > 0
        ? data.translation
        : data.original}
      {error && "Error"}
    </span>
  );
};

interface ITranslationResponse {
  data: {
    translations: {
      translatedText: string;
    }[];
  };
}

// takes values needed to translate, largetLanguage and text for the Load button,
// returns two an object wit htranslated spans and a button
const useTranslatedValues = (
  values: { [entry: string]: string }[],
  targetLanguage: LocalesEnum,
  buttonText: string
) => {
  const valuesString = () => {
    let res = "";
    for (const [_, v] of Object.entries(values)) {
      for (const [__, v2] of Object.entries(v)) {
        res += v2.replaceAll(/[\d*\s\\.,]/g, "");
        // res += v2.replaceAll(/[\d*\s\.,]/g, "");
      }
    }
    return res;
  };
  const shouldTranslate =
    shouldTranslateIntoRussian(valuesString()) || targetLanguage !== "ru";

  const [numValues, setNumvalues] = useState(() => {
    let count = 0;
    values.forEach((value) => {
      for (const entry of Object.entries(value)) {
        count++;
      }
    });
    return count;
  });
  const [numberOfLoadedValues, setNumberOfLoadedValues] = useState(0);
  const increaseLoadedValsCount = () => {
    setNumberOfLoadedValues((numberOfLoadedValues) => numberOfLoadedValues + 1);
  };
  const [toggleTranslation, setToggleTranslation] = useState(false);
  const valuesMap: {
    [title: string]: JSX.Element;
  } = {};

  if (values && Array.isArray(values)) {
    values.forEach((arrayOfPairs) => {
      for (const [key, value] of Object.entries(arrayOfPairs)) {
        valuesMap[key] = (
          <TranslateableSpan
            text={value}
            targetLanguage={targetLanguage}
            increaseLoadedValsCount={increaseLoadedValsCount}
            toggleTranslation={toggleTranslation}
          />
        );
      }
    });
  }

  const loading = toggleTranslation
    ? numberOfLoadedValues !== numValues
      ? true
      : false
    : false;

  return {
    shouldTranslate: shouldTranslate,
    valuesMap,
    TranslationButton: (
      <TranslationButton
        shouldTranslate={shouldTranslate}
        onClick={() => setToggleTranslation(!toggleTranslation)}
        loading={loading}
        text={buttonText}
      />
    ),
  };
};

export default useTranslatedValues;

export const shouldTranslateIntoRussian = (text: string, threshold = 0.5) => {
  // function counts the number of non-Russian symbols in text and decides if the text should be translated into Russian
  const russianLetters = "абвгдеёжзийклмнопрстуфхцчщэюя";
  let nonRussianLettersCount = 0;
  text.split("").forEach((char) => {
    if (!russianLetters.includes(char.toLowerCase())) {
      nonRussianLettersCount++;
    }
  });
  const nonRussianRatio = nonRussianLettersCount / text.length;
  return nonRussianRatio > threshold ? true : false;
};
