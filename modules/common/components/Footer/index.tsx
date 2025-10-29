import Link from 'next/link';

import { ContactLinks } from '@common/components';

import LogoIcon from 'public/assets/svg/logo_new.svg';
import VkIcon from 'public/assets/footer/vk.svg';
import TelegramIcon from 'public/assets/footer/telegram.svg';
import TiktokIcon from 'public/assets/footer/tiktok.svg';
import YoutubeIcon from 'public/assets/footer/youtube.svg';
import OkIcon from 'public/assets/footer/ok.svg';

import styles from './styles.module.scss';

const SOCIAL_LINKS = [
  {
    svg: <YoutubeIcon />,
    href: 'https://youtube.com/@iq_manager_org?si=JCuI6FirjfljjnWf',
  },
  {
    svg: <VkIcon />,
    href: 'https://vk.com/iq_manager_org?from=groups',
  },
  {
    svg: <OkIcon />,
    href: 'https://ok.ru/group/70000036951570',
  },
  {
    svg: <TiktokIcon />,
    href: 'https://www.tiktok.com/@iqmanager',
  },

  {
    svg: <TelegramIcon />,
    href: 'https://t.me/iqmanager_org',
  },
];

const NAV_ROUTES = [
  { href: '/categories', label: 'Каталог' },
  { href: '/about', label: 'О нас' },
  { href: '/partners', label: 'Партнеры' },
  { href: '/clients', label: 'Клиенты' },
  { href: '/policy', label: 'Политика конфиденциальности' },
  { href: '/requisites', label: 'Реквизиты' },
  { href: '/contract-template/', label: 'Договор с заказчиком' },
];

export const Footer = () => {
  return (
    <footer>
      <div className={`${styles.footerShell} __container`}>
        <section className={styles.footerSection}>
          <h2 className={styles.footerTitle}>Оставайтесь в курсе новостей</h2>

          <ul className={styles.footerSocialList}>
            {SOCIAL_LINKS.map(({ svg, href }, index) => (
              <li key={index}>
                <Link
                  className={styles.footerSocialLink}
                  href={href}
                  target="_blank"
                >
                  {svg}
                </Link>
              </li>
            ))}
          </ul>

          <div className={styles.footerBody}>
            <nav>
              <ul className={styles.footerNavList}>
                {NAV_ROUTES.map(({ href, label }, index) => (
                  <li key={index}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <address className={styles.footerAddress}>
              <a className="roistat-phone" href="tel:+88007758566">
                8 800 775 85 66
              </a>
              <a href="mailto:IQmanager@iqmanager.org">
                IQmanager@iqmanager.org
              </a>
              <ContactLinks />
            </address>

            <Link className={styles.footerLogo} href="/">
              <LogoIcon fill="white" />
            </Link>
          </div>
        </section>
      </div>
    </footer>
  );
};
