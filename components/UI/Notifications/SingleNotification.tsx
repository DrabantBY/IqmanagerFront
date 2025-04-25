import clsx from 'clsx';
import React, { useEffect } from 'react';
import { removeNotification } from '../../../store/Notifications/notificationsSlice';
import { useAppDispatch } from '../../../store/store';

interface Props {
  message: string;
  styles: 'ERROR' | 'SUCCESS' | 'INFO';
}
const SingleNotification = ({ message, styles }: Props) => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(removeNotification({ message: message, styles: styles }));
    }, 3000);
    return () => {
      clearTimeout(timer);
    };
  });
  const returnStyle = (style: 'ERROR' | 'SUCCESS' | 'INFO') => {
    switch (style) {
      case 'ERROR':
        return 'bg-black text-white shadow-lg';
      case 'SUCCESS':
        return 'bg-iqGreen text-white shadow-green-300';
      case 'INFO':
        return 'bg-iqBlue text-white shadow-sky-300';
      default:
        return 'bg-iqBlue text-white shadow-sky-300';
    }
  };
  return (
    <div
      className={clsx(
        `${returnStyle(styles)}`,
        'w-80 z-[1000] h-auto opacity-100 shadow-md text-center pointer-events-auto animate-popup rounded-md mb-6 md:mr-8 flex items-center justify-center  font-medium text-base p-8',
      )}
    >
      {message}
    </div>
  );
};

export default SingleNotification;
