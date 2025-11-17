import { memo } from 'react';
import { Picture } from '@common/ui';

import styles from './styles.module.scss';

type NoDataProps = {
  title?: string;
  className?: string;
};

export const NoData = memo(
  ({ title = 'Тут ничего нет', className }: NoDataProps) => {
    return (
      <section className={className ?? styles.noDataShell}>
        <Picture
          classFigure={styles.noDataFigure}
          classImage={styles.noDataImage}
          src="/assets/png/nodata.png"
          alt="no data"
          sizes="360px"
        />
        <h2 className={styles.noDataTitle}>{title}</h2>
      </section>
    );
  },
);
