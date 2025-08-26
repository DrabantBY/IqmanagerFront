import styles from './styles.module.scss';

const YOUTUBE_SRC =
  'https://www.youtube.com/embed/cfiZyG8SNEI?controls=1&mute=0&rel=0';

export const VideoResume = () => {
  return (
    <section>
      <div className="__container">
        <iframe className={styles.aboutVideoIframe} src={YOUTUBE_SRC} />
      </div>
    </section>
  );
};
