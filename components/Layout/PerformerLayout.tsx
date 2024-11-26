import { MainWrapper } from "./MainWrapper";
import NotificationContainer from "../UI/Notifications/NotificationContainer";
import { Sidebar } from "../UI/Sidebar/Sidebar";
import dynamic from "next/dynamic";
import PerformerHeader from "./Header/PerformerHeader/PerformerHeader";

const DynamicFooter = dynamic(() => import("./Footer/Footer"));
// const DynamicHeader = dynamic(
//   () => import("./Header/PerformerHeader/PerformerHeader")
// );
const DynamicModal = dynamic(() => import("../Modal/Modal"));

interface ILayoutProps {
  children?: React.ReactNode;
}

export const PerformerLayout = ({ children }: ILayoutProps) => {
  return (
    <>
      <PerformerHeader />
      <DynamicModal />
      <Sidebar />
      <MainWrapper>{children}</MainWrapper>
      <NotificationContainer />
      <DynamicFooter />
    </>
  );
};
