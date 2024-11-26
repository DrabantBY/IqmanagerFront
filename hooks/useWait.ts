import { useEffect, useState } from "react";

export const useWait = (delay = 400) => {
  const [wait, setWait] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setWait(false);
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return { wait };
};
