import styles from './styles.module.scss';

export const OurTrust = () => {
  return (
    <div className="__container">
      <h2 className={styles.ourTrustTitle}>Почему доверяют нам?</h2>
      <ul className={styles.ourTrustList}>
        <li>Полный цикл организации – вам не нужно ни о чем беспокоиться.</li>
        <li>
          Опытные профессионалы – ивент-менеджеры, декораторы, ведущие и
          технические специалисты.
        </li>

        <li>
          Индивидуальный подход – каждое мероприятие отражает стиль и ценности
          клиента.
        </li>

        <li>Четкий тайминг и логистика – никаких непредвиденных ситуаций.</li>
      </ul>
    </div>
  );
};
