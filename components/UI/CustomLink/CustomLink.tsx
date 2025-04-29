import { FC, forwardRef } from 'react';
import Link from 'next/link';
import { LinkHref } from './types/LinkType';

interface CustomLinkProps {
  href?: string | LinkHref;
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const CustomLink: FC<CustomLinkProps> = forwardRef<
  HTMLAnchorElement,
  CustomLinkProps
>(function CustomLink(props, ref) {
  const { href, children, className, onClick, ...rest } = props;

  if (!href) return null;

  return (
    <Link
      href={href}
      passHref
      ref={ref}
      {...rest}
      className={className}
      onClick={onClick}
    >
      {children}
    </Link>
  );
});
