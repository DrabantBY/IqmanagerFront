import { Fragment } from 'react';

import { ACTIONS } from '@home/const';

import styles from './styles.module.scss';

export const ActionListSection = () => {
  return (
    <section id="action-list">
      <div className="__container">
        <div className={styles.sectionShell}>
          <h2 className={styles.sectionTitle}>Как это работает?</h2>
          <ul className={styles.sectionList}>
            {ACTIONS.map(({ title, description }, index) => (
              <Fragment key={index}>
                <li className={styles.sectionItem}>
                  {title}
                  <span>{description}</span>
                </li>
                {index === ACTIONS.length - 1 ? null : <hr />}
              </Fragment>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
