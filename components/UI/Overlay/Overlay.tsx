import { FC, memo } from 'react';
import clsx from 'clsx';

interface OverlayProps {
  className?: string;
  onClick?: () => void;
}

export const Overlay: FC<OverlayProps> = memo(function Overlay(
  props: OverlayProps,
) {
  const { className, onClick } = props;

  return <div onClick={onClick} className={clsx(className)} />;
});
