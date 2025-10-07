import { ApplicationBtn } from '@common/ui';

import styles from './styles.module.scss';

export const NoPosts = () => {
  return (
    <div className={styles.bannerSlide}>
      <p className={styles.bannerSubtitle}>
        Пока мы обновляем раздел и ищем новых звездных исполнителей, праздник
        может начаться уже сейчас. Оставьте заявку, и менеджер свяжется с вами
        для бесплатной консультации.
      </p>

      <ApplicationBtn
        className={styles.bannerBtn}
        type="REQUEST"
        label="оставить заявку"
      />
    </div>
  );
};
