import * as NI18n from 'next-i18next/dist/commonjs';
export const { appWithTranslation, serverSideTranslations } = NI18n;
export type { TFunction } from 'i18next';

import { useTranslation as useTOrig } from 'next-i18next/dist/commonjs';

export function useTranslation<Ns extends string | string[] = string>(
  ns?: Ns,
  opts?: any,
) {
  const { t: rawT, ...rest } = useTOrig<any>(ns as any, opts);

  const tSafe = (key: string, options?: any): string => {
    const out = (rawT as any)(key, options);
    return typeof out === 'string' ? out : String(out ?? '');
  };

  return { t: tSafe, ...rest };
}
