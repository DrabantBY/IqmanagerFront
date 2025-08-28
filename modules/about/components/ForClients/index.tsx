import { AboutImage } from '@about/components';

import styles from './styles.module.scss';

type ForClientsProps = {
  title: string;
  list: string[];
  srcImage: string;
};

export const ForClients = ({ title, list, srcImage }: ForClientsProps) => {
  return (
    <div className={`${styles.forClientsShell} __container`}>
      <h2 className={styles.forClientsTitle}>{title}</h2>

      <AboutImage srcImage={srcImage} />

      <ul className={styles.forClientsList}>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};
