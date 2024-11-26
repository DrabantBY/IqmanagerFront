import { MainWrapper } from './MainWrapper';
import NotificationContainer from '../UI/Notifications/NotificationContainer';
// import { Sidebar } from './Sidebar/Sidebar';
// import MobileBottomMenu from '../UI/MobileBottomMenu/MobileBottomMenu';
import dynamic from 'next/dynamic';
import Header from './Header/ClientHeader/Header';
import { useRouter } from 'next/router';

const DynamicFooter = dynamic(() => import('./Footer/Footer'));
const DynamicModal = dynamic(() => import('../Modal/Modal'));

interface ILayoutProps {
  children?: React.ReactNode;
}

export const ClientLayout = ({ children }: ILayoutProps) => {
  const { asPath } = useRouter();
  const isCMSPage = asPath.includes('/cms');
  return (
    <>
      <Header />
      <DynamicModal />
      {/* <Sidebar /> */}
      <MainWrapper>{children}</MainWrapper>
      <NotificationContainer />
      {/* <MobileBottomMenu /> */}
      {!isCMSPage && (<DynamicFooter />)}
    </>
  );
};
