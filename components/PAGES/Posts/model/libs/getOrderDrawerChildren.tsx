import { ReactNode } from "react";
import NewOrderModal from "../../../../Modal/OrderModal/OrderModal";
import OrderSuccess from "../../../../Modal/OrderModal/OrderSuccess/OrderSuccess";

type getDrawerChildren = (children: OrderChildrenType) => ReactNode;

export type OrderChildrenType = "ORDER_CONTENT" | "SUCCESS_ORDER_MODAL";

export const getOrderDrawerChildren: getDrawerChildren = (children) => {
  switch (children) {
    case 'ORDER_CONTENT':
      return <NewOrderModal />;
    case 'SUCCESS_ORDER_MODAL':
      return <OrderSuccess />;
    default:
      return null;
  }
};
