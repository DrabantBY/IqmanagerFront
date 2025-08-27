import styles from './styles.module.scss';

export const OurPartner = () => {
  return (
    <div className="__container">
      <article className={styles.ourPartnerContent}>
        <h2 className={styles.ourPartnerTitle}>
          IQ Manager — ваш надежный партнер в digital-продвижении
        </h2>

        <p className={styles.ourPartnerText}>
          Мы — команда экспертов с 14-летним опытом в SEO, контекстной рекламе и
          комплексном продвижении бизнеса в интернете.
        </p>

        <p className={styles.ourPartnerText}>
          Наша миссия — не просто выполнять задачи, а приносить реальную прибыль
          клиентам через продуманные стратегии и современные технологии.
        </p>
      </article>
    </div>
  );
};
