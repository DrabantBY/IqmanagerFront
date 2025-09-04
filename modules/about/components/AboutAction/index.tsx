import Link from 'next/link';

import styles from './styles.module.scss';

type AboutActionProps = {
  title: string;
  label: string;
  link: string;
};

export const AboutAction = ({ title, label, link }: AboutActionProps) => {
  return (
    <section>
      <div className="__container">
        <article className={styles.aboutActionShell}>
          <h2 className="aboutPageTitle">{title}</h2>
          <Link className="aboutPageLink" href={link}>
            {label}
          </Link>
        </article>
      </div>
    </section>
  );
};
