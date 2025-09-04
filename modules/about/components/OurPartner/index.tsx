import styles from './styles.module.scss';

export const OurPartner = () => {
  return (
    <section id="difitMarketing">
      <div className="__container">
        <article className={styles.ourPartnerShell}>
          <h2 className="aboutPageTitle">
            IQ Manager — ваш надежный партнер в digital-продвижении
          </h2>

          <p className="aboutPageText">
            Мы — команда экспертов с 14-летним опытом в SEO, контекстной рекламе
            и комплексном продвижении бизнеса в интернете.
          </p>

          <p className="aboutPageText">
            Наша миссия — не просто выполнять задачи, а приносить реальную
            прибыль клиентам через продуманные стратегии и современные
            технологии.
          </p>
        </article>
      </div>
    </section>
  );
};
