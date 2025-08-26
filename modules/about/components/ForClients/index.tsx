import Image from 'next/image';

import styles from './styles.module.scss';

type ForClientsProps = {
  title: string;
  list: string[];
  src: string;
};

export const ForClients = ({ title, list, src }: ForClientsProps) => {
  return (
    <div className={`${styles.forClientsShell} __container`}>
      <h2 className={styles.forClientsTitle}>{title}</h2>

      <figure className={styles.forClientsFigure}>
        <Image
          className={styles.forClientsImage}
          src={src}
          alt="section picture"
          fill
          sizes="350px"
        />
      </figure>

      <ul className={styles.forClientsList}>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};
