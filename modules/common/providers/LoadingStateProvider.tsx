import type { ReactNode, TransitionStartFunction } from 'react';

import { createContext, useTransition } from 'react';

type LoadingStateProviderProps = {
  children: ReactNode;
};

export const LoadingStateContext = createContext<boolean>(false);
export const LoadingStartContext =
  createContext<TransitionStartFunction | null>(null);

export const LoadingStateProvider = ({
  children,
}: LoadingStateProviderProps) => {
  const [transition, startTransition] = useTransition();

  return (
    <LoadingStartContext value={startTransition}>
      <LoadingStateContext value={transition}>{children}</LoadingStateContext>
    </LoadingStartContext>
  );
};
