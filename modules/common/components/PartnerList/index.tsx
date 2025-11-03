import type { CommonType } from '@common/types';

import Link from 'next/link';

import { useState, Activity } from 'react';

import { Picture } from '@common/ui';

import styles from './styles.module.scss';

type PartnerListProps = {
  partners: CommonType.PartnerLink[];
  size?: number;
};

export const PartnerList = ({
  partners,
  size = partners.length,
}: PartnerListProps) => {
  const [visible, setVisible] = useState<boolean>(
    () => size === partners.length,
  );

  return (
    <>
      <ul className={styles.partnersList}>
        {partners.slice(0, size).map((partner) => (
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
        <Activity mode={visible ? 'visible' : 'hidden'}>
          {partners.slice(size).map((partner) => (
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
        </Activity>
      </ul>

      {size === partners.length ? null : (
        <button
          className={styles.partnersToggle}
          type="button"
          onClick={() => setVisible((state) => !state)}
        >
          {visible ? 'Скрыть' : 'Смотреть еще'}
        </button>
      )}
    </>
  );
};
