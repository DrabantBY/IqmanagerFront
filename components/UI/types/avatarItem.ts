import { ReactNode } from 'react';
import { LinkHref } from '../CustomLink/types/LinkType';

export interface AvatarItem {
  content?: ReactNode;
  disabled?: boolean;
  href?: string | LinkHref;
  onClick?: () => void;
  className?: string;
}
