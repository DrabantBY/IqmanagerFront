import { VK_SRC } from '@about/const';

import styles from './styles.module.scss';

export const VideoResume = () => {
  return (
    <section>
      <div className="__container">
        <iframe className={styles.aboutVideoIframe} src={VK_SRC} />
      </div>
    </section>
  );
};
