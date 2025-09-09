import Link from 'next/link';

import styles from './styles.module.scss';

const links = [
  {
    title: 'звезды',
    href: '#popularStars',
  },
  {
    title: 'ди-джеи',
    href: '#',
  },
  {
    title: 'музыканты',
    href: '#',
  },
  {
    title: 'шоумены',
    href: '#',
  },
  {
    title: 'ведущие',
    href: '#',
  },
  {
    title: 'кейтеринг',
    href: '#',
  },
];

export const ShowcaseSection = () => {
  return (
    <section>
      <div className={`${styles.showcaseSection} __container`}>
        <div className={styles.showcaseBanner} />

        <p className={styles.showcaseDescription}>
          IQ Manager — это умный конструктор мероприятий. Мы помогаем быстро и
          удобно связаться с профессионалами среды и организовать событие на
          любой вкус! Как это сделать? Смотри&nbsp;
          <Link href="/#action-list">тут</Link>
        </p>

        <ul className={styles.showcaseLinkList}>
          {links.map(({ title, href }) => (
            <li key={title}>
              <Link href={href} className={styles.showcaseLink}>
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
