import styles from './styles.module.scss';

export const OurEvents = () => {
  return (
    <div className="__container">
      <h2 className={styles.ourEventsTitle}>Какие мероприятия мы проводим?</h2>

      <ul className={styles.ourEventsList}>
        <li></li>

        <li>
          Частные праздники
          <span>Тимбилдинги, новогодние вечеринки, юбилеи компаний.</span>
        </li>

        <li></li>

        <li>
          Корпоративы
          <span>Свадьбы, дни рождения, детские мероприятия.</span>
        </li>

        <li></li>

        <li>
          Бизнес-ивенты
          <span>Конференции, презентации, выставки.</span>
        </li>

        <li></li>

        <li>
          Тематические вечеринки
          <span>От ретро-стиля до футуристических проектов.</span>
        </li>
      </ul>
    </div>
  );
};
