import { ReactNode } from 'react';
import OrderSuccess from '../../../../Modal/OrderModal/OrderSuccess/OrderSuccess';
import AdminOrderModal from 'components/Modal/OrderModal/AdminOrderModal';
import ClientOrderModal from 'components/Modal/OrderModal/ClientOrderModal';

type getDrawerChildren = (children: OrderChildrenType) => ReactNode;

export type OrderChildrenType = 'ORDER_CONTENT' | 'SUCCESS_ORDER_MODAL' | 'ORDER_CONTENT_ADMIN';

export const getOrderDrawerChildren: getDrawerChildren = (children) => {
  switch (children) {
    case 'ORDER_CONTENT':
      return <ClientOrderModal />;
    case 'ORDER_CONTENT_ADMIN':
      return <AdminOrderModal />
    case 'SUCCESS_ORDER_MODAL':
      return <OrderSuccess />;
    default:
      return null;
  }
};
