import styles from './styles.module.scss';

const list = [
  'Опыт и экспертиза — более 50 успешных госзакупок на сумму 168 млн р. (ссылка на наши клиенты) в разных нишах.',
  'Содружеством компаний проведено более 5000 мероприятий',
  'База из более чем 2500 артистов в России и за рубежом.',
  'Индивидуальный подход — анализируем ваш бизнес и предлагаем решения без шаблонов.',
  'Прозрачность — вы видите все этапы работы и результаты в режиме онлайн.',
  'Команда профессионалов — SEO-специалисты, маркетологи, копирайтеры и аналитики, которые работают слаженно.',
];

export const OurSelect = () => {
  return (
    <section id="ourSelect">
      <div className="__container">
        <article className={styles.ourSelectShell}>
          <h2 className="aboutPageTitle">Почему выбирают нас?</h2>
          <ul className={styles.ourSelectList}>
            {list.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};
