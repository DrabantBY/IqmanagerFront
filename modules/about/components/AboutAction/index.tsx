import Link from 'next/link';

import { DialogBtn } from '@layout/components';

import styles from './styles.module.scss';

type AboutActionProps = {
  title: string;
  label: string;
  link?: string | null;
  register?: boolean;
};

export const AboutAction = ({
  title,
  label,
  link = null,
  register = false,
}: AboutActionProps) => {
  return (
    <section>
      <div className="__container">
        <article className={styles.aboutActionShell}>
          <h2 className="aboutPageTitle">{title}</h2>
          {!register ? null : (
            <DialogBtn className="aboutPageLink" label={label} />
          )}

          {!link ? null : (
            <Link className="aboutPageLink" href={link}>
              {label}
            </Link>
          )}
        </article>
      </div>
    </section>
  );
};
