import styles from './styles.module.scss';
import { AboutImage } from '@about/components';

export const OurEvents = () => {
  return (
    <section id="ourEvents">
      <div className="__container">
        <article className={styles.ourEventsShell}>
          <h2 className="aboutPageTitle">Какие мероприятия мы проводим?</h2>

          <ul className={styles.ourEventsList}>
            <li>
              <AboutImage srcImage="/assets/about/our_events/bg1.jpg" />
            </li>

            <li>
              Частные праздники
              <span>Тимбилдинги, новогодние вечеринки, юбилеи компаний.</span>
            </li>

            <li>
              <AboutImage srcImage="/assets/about/our_events/bg2.jpg" />
            </li>

            <li>
              Корпоративы
              <span>Свадьбы, дни рождения, детские мероприятия.</span>
            </li>

            <li>
              <AboutImage srcImage="/assets/about/our_events/bg3.jpg" />
            </li>

            <li>
              Бизнес-ивенты
              <span>Конференции, презентации, выставки.</span>
            </li>

            <li>
              <AboutImage srcImage="/assets/about/our_events/bg4.jpg" />
            </li>

            <li>
              Тематические вечеринки
              <span>От ретро-стиля до футуристических проектов.</span>
            </li>
          </ul>
        </article>
      </div>
    </section>
  );
};
