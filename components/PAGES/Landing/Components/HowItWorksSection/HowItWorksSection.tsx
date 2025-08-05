import { Fragment } from 'react';
import styles from './styles.module.scss';

const steps = [
  {
    title: 'Выбираешь услугу',
    description:
      'В каталоге выбираете то, что актуально для вас и добавляете в корзину',
  },
  {
    title: 'Смотришь расписание',
    description:
      'После выбора артиста будет доступно его расписание. Выбираете свободное окно',
  },
  {
    title: 'Заключаешь договор',
    description:
      'Все просто и прозрачно. Договор заключается онлайн, быстро и удобно. Вы заполняете анкету — мы присылаем договор.',
  },
];

export const HowItWorksSection = () => {
  return (
    <div className={`${styles.sectionShell} __container`}>
      <h2 className={styles.sectionTitle}>Как это работает?</h2>

      <ul className={styles.sectionList}>
        {steps.map(({ title, description }, index) => (
          <Fragment key={index}>
            <li className={styles.sectionItem}>
              <span className={styles.sectionIndex}>{index + 1}</span>
              <span className={styles.sectionSubtitle}>{title}</span>
              <span className={styles.sectionText}>{description}</span>
              <span className={styles.sectionI}>i</span>
            </li>

            {index === steps.length - 1 ? null : <hr />}
          </Fragment>
        ))}
      </ul>
    </div>
  );
};
