import styles from './styles.module.scss';

export const OurMission = () => {
  return (
    <section id="ourMission">
      <div className="__container">
        <article className={styles.ourMissionContent}>
          <h2 className="aboutPageTitle">Наша миссия</h2>

          <p className={styles.ourMissionText}>
            Мы упрощаем организацию событий, экономя ваше время и нервы.
          </p>

          <p className={styles.ourMissionText}>
            Сейчас платформа работает в Москве и области, но наша цель — выйти
            на международный уровень, чтобы вы могли заказывать и предлагать
            услуги в любой точке мира.
          </p>
        </article>
      </div>
    </section>
  );
};
