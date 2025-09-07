import Link from 'next/link';
import styles from './styles.module.scss';

type DownloadFileProps = {
  label: string;
  href: string;
};

export const DownloadFile = ({ label, href }: DownloadFileProps) => {
  return (
    <Link className={styles.downloadFile} href={href} download>
      {label}
    </Link>
  );
};
