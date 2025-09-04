import styles from './styles.module.scss';

const list = [
  'Честность — реальные сроки и прогнозы, не обещаем «трафик за 3 дня»',
  'Ответственность — если берем проект, то доводим до результата',
  'Постоянное развитие — следим за трендами и внедряем лучшие практики',
];

export const OurPrinciples = () => {
  return (
    <section id="ourPrinciples">
      <div className="__container">
        <article className={styles.ourPrinciplesShell}>
          <h2 className="aboutPageTitle">Наши принципы</h2>
          <ul className={styles.ourPrinciplesList}>
            {list.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};
