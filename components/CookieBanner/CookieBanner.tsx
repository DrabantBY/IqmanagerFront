import Button from 'components/UI/Buttons/Button';
import { useEffect, useState } from 'react';

const COOKIE_NAME = 'cookie_consent';
const MAX_AGE = 60 * 60 * 24 * 365;

const getCookie = (name: string) =>
  document.cookie
    .split('; ')
    .find((c) => c.startsWith(name + '='))
    ?.split('=')[1];

const setCookie = (name: string, value: string, maxAge = MAX_AGE) => {
  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
};

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && !getCookie(COOKIE_NAME)) {
      setShow(true);
    }
  }, []);

  const accept = () => {
    setCookie(COOKIE_NAME, 'accepted');
    setShow(false);
  };

  const decline = () => {
    setCookie(COOKIE_NAME, 'declined');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      className="
        fixed bottom-0 left-1/2 -translate-x-1/2
        z-50
        w-full max-w-[1400px]
        bg-slate-200 shadow-2xl
        flex flex-col md:flex-row gap-3
        p-5 font-interTight font-medium text-md
        sm:items-center sm:justify-between
      "
    >
      <p className="leading-5">
        Мы используем файлы cookie для корректной работы сайта и улучшения
        пользовательского опыта. Продолжая использовать сайт, вы соглашаетесь с
        обработкой cookie в соответствии с&nbsp;
        <a
          href="/policy"
          target="_blank"
          className="underline text-iqBlueColor hover:text-iqAccentColor"
        >
          Политикой конфиденциальности
        </a>
        .
      </p>

      <div className="flex gap-3 shrink-0">
        <Button style="FANCY" onClick={accept} title="Согласен" />
        <Button style="GHOST" onClick={decline} title="Отказаться" />
      </div>
    </div>
  );
}

function enableOptionalScripts() {
  //place for further analitics and other optional scripts
}
