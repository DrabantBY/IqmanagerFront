type SimpleBannerProps = {
  text: string;
};

import styles from './styles.module.scss';

export const SimpleBanner = ({ text }: SimpleBannerProps) => {
  return <p className={styles.simpleBanner}>{text}</p>;
};
