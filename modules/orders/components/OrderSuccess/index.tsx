import Link from 'next/link';

import styles from './styles.module.scss';

type OpenDialogProps = {
  callback: () => void;
};

export const OrderSuccess = ({ callback }: OpenDialogProps) => {
  return (
    <div className={styles.successShell}>
      Информация о заказе отправлена исполнителю и ожидает подтверждения.
      Желаете перейти в раздел заказов или остаться в корзине?
      <div className={styles.successControls}>
        <button
          className={styles.successAction}
          type="button"
          onClick={callback}
        >
          остаться
        </button>
        <Link
          className={styles.successAction}
          href="/orders"
          onClick={callback}
        >
          перейти
        </Link>
      </div>
    </div>
  );
};
