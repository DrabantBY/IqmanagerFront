import Image from 'next/image';
import Link from 'next/link';

import styles from './styles.module.scss';

const CONTACT_LIST = [
  {
    link: 'tel:+88007758566',
    src: '/assets/png/phone.png',
    alt: 'phone link',
    width: 48,
    height: 48,
  },

  {
    link: 'https://wa.me/79661322677',
    src: '/assets/png/whatsapp.png',
    alt: 'whatsapp link',
    width: 48,
    height: 48,
  },

  {
    link: 'https://t.me/iqmanager',
    src: '/assets/png/telegram.png',
    alt: 'telegram link',
    width: 48,
    height: 48,
  },
];

export const ContactLinks = () => {
  return (
    <ul className={styles.contactList}>
      {CONTACT_LIST.map(({ link, ...rest }) => (
        <li className={styles.contactItem} key={link}>
          <Link href={link}>
            <Image {...rest} />
          </Link>
        </li>
      ))}
    </ul>
  );
};
