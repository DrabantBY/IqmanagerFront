import { MainWrapper } from './MainWrapper';
import NotificationContainer from '../UI/Notifications/NotificationContainer';
import dynamic from 'next/dynamic';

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
      <MainWrapper>{children}</MainWrapper>
      <NotificationContainer />
      <DynamicFooter />
    </>
  );
};
