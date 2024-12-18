import { TranslateIcon } from '@heroicons/react/outline';
import { useTranslation } from 'next-i18next';
import { useEffect, useState } from 'react';
import LoaderAbsolute from '../components/UI/Loaders/LoaderAbsolute';
import sleep from '../utils/sleep';

const apiKey = process.env.NEXT_PUBLIC_GOOGLE_TRANSLATE_API_KEY ?? '';
const DISABLE_TRANSLATION = true; 

export const useTranslate = (
  value: string,
  originLang: string,
  targetLang: string,
) => {
  const [translation, setTranslation] = useState<string>(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [isLoading, setLoading] = useState(false);
  useEffect(() => {
    //Disable translation hook
    if (DISABLE_TRANSLATION) {
      setTranslation(null);
      return;
    }

    if (translation === null && showTranslation) {
      const fetchTranslation = async () => {
        setLoading(true);
        const maxDelay = 400;
        const startTime = new Date();
        const res = await fetch(
          `https://translation.googleapis.com/language/translate/v2?key=${apiKey}`,
          {
            method: 'POST',
            body: JSON.stringify({
              q: value,
              // source: "ru",
              target: targetLang,
              format: 'text',
            }),
          },
        );
        // delay for a smooth animation
        const fetchEndTime = new Date();
        if (Number(fetchEndTime) - Number(startTime) < 400) {
          await sleep(maxDelay - (Number(fetchEndTime) - Number(startTime)));
        }
        if (res.ok) {
          const responseData: ITranslationResponse = await res.json();
          setTranslation(responseData.data.translations[0].translatedText);
          setLoading(false);
        } else {
          setLoading(false);
        }
      };
      fetchTranslation();
    }
  }, [showTranslation, targetLang, translation, value]);

  return {
    toggleTranslate: setShowTranslation,
    value: showTranslation && translation ? translation : value,
    isTranslatedValue: showTranslation,
    isLoading,
    shouldTranslate:
      targetLang === 'ru' && !shouldTranslateIntoRussian(value) ? false : true,
    DefaultButton: DefaultButton,
  };
};

const DefaultButton = ({
  onClick,
  loading,
  shouldTranslate = true,
}: {
  onClick: () => void;
  loading: boolean;
  shouldTranslate?: boolean;
}) => {
  const { t } = useTranslation('common');
  const text = t('translate-verb');

  return (
    <button
      style={{
        width: `calc(${text.length}ch + 1rem)`,
        display: shouldTranslate ? 'flex' : 'none',
      }}
      onClick={onClick}
      className="grayscale border-none px-0 bg-transparent text-xs text-blue-500 justify-start items-center h-fit  relative"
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

export const shouldTranslateIntoRussian = (text: string, threshold = 0.5) => {
  // function counts the number of non-Russian symbols in text and decides if the text should be translated into Russian
  const russianLetters = 'абвгдеёжзийклмнопрстуфхцчщэюя';
  let nonRussianLettersCount = 0;
  text.split('').forEach((char) => {
    if (!russianLetters.includes(char.toLowerCase())) {
      nonRussianLettersCount++;
    }
  });
  const nonRussianRatio = nonRussianLettersCount / text.length;
  return nonRussianRatio > threshold ? true : false;
};

interface ITranslationResponse {
  data: {
    translations: {
      translatedText: string;
    }[];
  };
}
