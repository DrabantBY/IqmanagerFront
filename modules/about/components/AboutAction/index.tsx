import Link from 'next/link';

import { ProposalForm } from '@common/components';

import styles from './styles.module.scss';
import { RegisterBtn } from '@common/ui';

type AboutActionProps = {
  title: string;
  label: string;
  link?: string | null;
  register?: boolean;
  proposal?: boolean;
};

export const AboutAction = ({
  title,
  label,
  link = null,
  register = false,
  proposal = false,
}: AboutActionProps) => {
  return (
    <section>
      <div className="__container">
        <article className={styles.aboutActionShell}>
          <h2 className="aboutPageTitle">{title}</h2>
          {!register ? null : (
            <RegisterBtn className="aboutPageLink" label={label} />
          )}

          {!link ? null : (
            <Link className="aboutPageLink" href={link}>
              {label}
            </Link>
          )}

          {!proposal ? null : (
            <ProposalForm className="aboutPageLink" label={label} />
          )}
        </article>
      </div>
    </section>
  );
};
