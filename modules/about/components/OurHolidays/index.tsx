import styles from './styles.module.scss';

export const OurHolidays = () => {
  return (
    <section id="ourHolidays">
      <div className="__container">
        <article className={styles.ourHolidaysShell}>
          <h2 className="aboutPageTitle">Организация праздников</h2>
          <p className="aboutPageText">
            IQ Manager – инновационная платформа, где также можно организовать
            любое мероприятие под ключ с креативом и точностью.
          </p>
          <p className="aboutPageText">
            Мы создаем «незабываемые события» – от корпоративных праздников до
            масштабных торжеств. Наша команда берет на себя все заботы: от
            разработки концепции до безупречной реализации. Ваш праздник будет
            идеальным – вовремя, в рамках бюджета и с wow-эффектом.
          </p>
        </article>
      </div>
    </section>
  );
};
