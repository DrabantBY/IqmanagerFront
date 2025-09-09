import Link from 'next/link';

import styles from './styles.module.scss';
import { ApplicationBtn } from '@common/ui';

type AboutActionProps = {
  title: string;
  label: string;
  link: string | null;
  action: 'REGISTER' | 'REQUEST' | null;
};

export const AboutAction = ({
  title,
  label,
  link,
  action,
}: AboutActionProps) => {
  return (
    <section>
      <div className="__container">
        <article className={styles.aboutActionShell}>
          <h2 className="aboutPageTitle">{title}</h2>

          {link ? (
            <Link className="aboutPageLink" href={link}>
              {label}
            </Link>
          ) : null}

          {action ? (
            <ApplicationBtn
              className="aboutPageLink"
              type={action}
              label={label}
            />
          ) : null}
        </article>
      </div>
    </section>
  );
};
