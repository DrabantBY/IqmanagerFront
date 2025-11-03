import { CLIENTS } from '@common/const';
import { PartnerList } from '@common/components';

import styles from './styles.module.scss';

export const ClientsSection = () => {
  return (
    <section>
      <div className="__container">
        <div className={styles.clientsShell}>
          <h2 className={styles.clientsTitle}>Наши клиенты</h2>
          <PartnerList partners={CLIENTS} size={12} />
        </div>
      </div>
    </section>
  );
};
