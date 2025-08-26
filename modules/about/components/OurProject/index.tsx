import styles from './styles.module.scss';

export const OurProject = () => {
  return (
    <div className="__container">
      <article className={styles.ourProjectShell}>
        <h2 className={styles.ourProjectTitle}>Наш проект</h2>
        <p className={styles.ourProjectText}>
          Мы создали эту платформу, чтобы соединить звёзд, артистов, музыкантов,
          диджеев, художников, организаторов мероприятий, площадки, кейтеринг,
          фотографов, видеографов и всех профес-сионалов event-индустрии
          напрямую с заказчиками.
        </p>

        <p className={styles.ourProjectText}>
          Это — Uber для праздников. Быстро, удобно, без лишних звонков и
          переговоров.
        </p>
      </article>
    </div>
  );
};
