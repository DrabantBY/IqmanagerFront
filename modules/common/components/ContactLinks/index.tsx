import Image from 'next/image';
import Link from 'next/link';

import styles from './styles.module.scss';

export const ContactLinks = () => {
  return (
    <ul className={styles.contactList}>
      <li className={styles.contactItem}>
        <Link className="roistat-phone" href="tel:+88007758566">
          <Image
            src="/assets/png/phone.png"
            alt="phone link"
            width={48}
            height={48}
          />
        </Link>
      </li>

      <li className={styles.contactItem}>
        <Link href="https://wa.me/79661322677">
          <Image
            src="/assets/png/whatsapp.png"
            alt="whatsapp link"
            width={48}
            height={48}
          />
        </Link>
      </li>

      <li className={styles.contactItem}>
        <Link href="https://t.me/iqmanager">
          <Image
            src="/assets/png/telegram.png"
            alt="telegram link"
            width={48}
            height={48}
          />
        </Link>
      </li>
    </ul>
  );
};
