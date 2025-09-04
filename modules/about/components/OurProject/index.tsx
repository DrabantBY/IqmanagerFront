import styles from './styles.module.scss';

export const OurProject = () => {
  return (
    <section id="ourProject">
      <div className="__container">
        <article className={styles.ourProjectShell}>
          <h2 className="aboutPageTitle">Наш проект</h2>
          <p className="aboutPageText">
            Мы создали эту платформу, чтобы соединить звёзд, артистов,
            музыкантов, диджеев, художников, организаторов мероприятий,
            площадки, кейтеринг, фотографов, видеографов и всех профес-сионалов
            event-индустрии напрямую с заказчиками.
          </p>

          <p className="aboutPageText">
            Это — Uber для праздников. Быстро, удобно, без лишних звонков и
            переговоров.
          </p>
        </article>
      </div>
    </section>
  );
};
