import Link from 'next/link';

import { ProposalForm } from '@common/components';

import styles from './styles.module.scss';

type AboutActionProps = {
  title: string;
  label: string;
  link: string | null;
};

export const AboutAction = ({ title, label, link }: AboutActionProps) => {
  return (
    <section>
      <div className="__container">
        <article className={styles.aboutActionShell}>
          <h2 className="aboutPageTitle">{title}</h2>

          {link ? (
            <Link className="aboutPageLink" href={link}>
              {label}
            </Link>
          ) : (
            <ProposalForm className="aboutPageLink" label={label} />
          )}
        </article>
      </div>
    </section>
  );
};
