import styles from './styles.module.scss';

const list = [
  'Честность — не обещаем «волшебный трафик за 3 дня», только реальные сроки и прогнозы.',
  'Ответственность — если берем проект, то доводим до результата.',
  'Постоянное развитие — следим за трендами digital и внедряем лучшие практики.',
];

export const OurPrinciples = () => {
  return (
    <section>
      <div className="__container">
        <h2 className={styles.ourPrinciplesTitle}>Наши принципы</h2>

        <ul className={styles.ourPrinciplesList}>
          {list.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};
