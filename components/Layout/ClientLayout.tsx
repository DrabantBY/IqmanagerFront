import { MainWrapper } from './MainWrapper';

import dynamic from 'next/dynamic';

import { Footer } from '@layout/components';

// const Header = dynamic(() => import('./Header/ClientHeader/Header'), {
//   ssr: false,
// });

import { Header } from '@layout/components';

interface ILayoutProps {
  children?: React.ReactNode;
}

export const ClientLayout = ({ children }: ILayoutProps) => {
  return (
    <>
      <Header />
      <MainWrapper>{children}</MainWrapper>
      <Footer />
    </>
  );
};
