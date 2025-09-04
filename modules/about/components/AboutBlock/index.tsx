import styles from './styles.module.scss';

export const AboutBlock = () => {
  return (
    <section>
      <div className="__container">
        <p className={`${styles.aboutBlock} aboutPageText`}>
          Мы не просто агентство, а партнеры, которые заинтере- сованы в вашем
          росте. Каждый проект — это вызов, который мы принимаем с энтузиазмом.
        </p>
      </div>
    </section>
  );
};
