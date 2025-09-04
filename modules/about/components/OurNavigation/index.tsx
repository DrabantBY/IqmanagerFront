import Link from 'next/link';

import styles from './styles.module.scss';

const links = [
  { label: 'наш проект', href: '#ourProject' },
  { label: 'для артистов', href: '#forArtists' },
  { label: 'для заказчиков', href: '#forCustomers' },
  { label: 'наша миссия', href: '#ourMission' },
  {
    label: 'digital-продвижение',
    href: '#difitMarketing',
  },
  { label: 'почему выбирают нас', href: '#ourSelect' },
  { label: 'наши принципы', href: '#ourPrinciples' },
  { label: 'увеличение продаж', href: '#boostSales' },
  { label: 'организация праздников', href: '#ourHolidays' },
  { label: 'наши мероприятия', href: '#ourEvents' },
  { label: 'заказать праздник', href: '#orderEvent' },
];

export const OurNavigation = () => {
  return (
    <section className={styles.ourNavigationSection}>
      <div className="__container">
        <h2 className="aboutPageTitle">Навигация по странице</h2>

        <ul className={styles.ourNavigationList}>
          {links.map(({ label, href }, index) => (
            <li key={index}>
              <Link className="aboutPageLink" href={href}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
