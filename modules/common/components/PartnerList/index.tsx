import type { CommonType } from '@common/types';

import Link from 'next/link';

import { Picture } from '@common/ui';

import styles from './styles.module.scss';

type PartnerListProps = {
  partners: CommonType.PartnerLink[];
};

export const PartnerList = ({ partners }: PartnerListProps) => {
  return (
    <ul className={styles.partnersList}>
      {partners.map((partner) => (
        <li key={partner.alt}>
          <Link
            className={styles.partnersLink}
            href={partner.href}
            target="_blank"
          >
            <Picture
              classFigure={styles.partnersFigure}
              classImage={styles.partnersImage}
              src={partner.src}
              alt={partner.alt}
              sizes="250px"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
};
