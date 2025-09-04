import { AboutImage } from '@about/components';

import styles from './styles.module.scss';

type ForClientsProps = {
  id: string;
  title: string;
  list: string[];
  srcImage: string;
};

export const ForClients = ({ id, title, list, srcImage }: ForClientsProps) => {
  return (
    <section id={id}>
      <div className="__container">
        <article className={styles.forClientsShell}>
          <h2 className="aboutPageTitle">{title}</h2>

          <AboutImage srcImage={srcImage} />

          <ul className={styles.forClientsList}>
            {list.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};
