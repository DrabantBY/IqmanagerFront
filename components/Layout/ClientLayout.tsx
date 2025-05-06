import { MainWrapper } from './MainWrapper';
import NotificationContainer from '../UI/Notifications/NotificationContainer';
// import { Sidebar } from './Sidebar/Sidebar';
// import MobileBottomMenu from '../UI/MobileBottomMenu/MobileBottomMenu';
import dynamic from 'next/dynamic';
// import Header from './Header/ClientHeader/Header';

const DynamicFooter = dynamic(() => import('./Footer/Footer'));
const DynamicModal = dynamic(() => import('../Modal/Modal'));
const Header = dynamic(() => import('./Header/ClientHeader/Header'), {
  ssr: false,
});

interface ILayoutProps {
  children?: React.ReactNode;
}

export const ClientLayout = ({ children }: ILayoutProps) => {
  return (
    <>
      <Header />
      <DynamicModal />
      {/* <Sidebar /> */}
      <MainWrapper>{children}</MainWrapper>
      <NotificationContainer />
      {/* <MobileBottomMenu /> */}
      <DynamicFooter />
    </>
  );
};
