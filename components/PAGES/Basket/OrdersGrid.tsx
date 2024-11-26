import React, { ReactNode } from 'react';

const OrdersGrid = ({ children }: { children: ReactNode }) => {
  return (
    <div className="w-full flex flex-col gap-y-6">
      {children}
    </div>
  );
};

export default OrdersGrid;
