import { Activity, useState } from 'react';

import { Spinner } from '@common/ui';

import { VK_SRC } from '@about/const';

import styles from './styles.module.scss';

export const VideoResume = () => {
  const [mode, setMode] = useState<'visible' | 'hidden'>('hidden');

  return (
    <section>
      <div className="__container">
        <div className={styles.aboutVideoShell}>
          {mode === 'hidden' ? <Spinner /> : null}
          <Activity mode={mode}>
            <iframe
              className={styles.aboutVideoIframe}
              src={VK_SRC}
              onLoad={() => setMode('visible')}
            />
          </Activity>
        </div>
      </div>
    </section>
  );
};
