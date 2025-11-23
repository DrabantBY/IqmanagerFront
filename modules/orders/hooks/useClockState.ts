import { useRouter } from 'next/navigation';

import { useEffect, useState } from 'react';

export const useClockState = (date: number) => {
  const [time, setTime] = useState(() => Math.max(0, date - Date.now()));
  const { refresh } = useRouter();

  useEffect(() => {
    if (time <= 0) return;

    const timer = setInterval(() => {
      setTime((prevTime) => prevTime - 1000);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (time <= 0) {
      refresh();
    }
  }, [time]);

  return time;
};
