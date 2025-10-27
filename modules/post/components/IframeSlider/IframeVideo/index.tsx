import { Activity, memo, useState } from 'react';

import { Spinner } from '@common/ui';
import { parseIframeSrc } from '@common/utils';

import styles from './styles.module.scss';

type IframeVideoProps = {
  url: string;
};

export const IframeVideo = memo(({ url }: IframeVideoProps) => {
  const [mode, setMode] = useState<'visible' | 'hidden'>('hidden');

  return (
    <>
      {mode === 'hidden' ? (
        <div className={styles.spinnerShell}>
          <Spinner />
        </div>
      ) : null}
      <Activity mode={mode}>
        <iframe
          className={styles.iframeVideo}
          src={parseIframeSrc(url)}
          onLoad={() => setMode('visible')}
        />
      </Activity>
    </>
  );
});
