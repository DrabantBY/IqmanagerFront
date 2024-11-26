import React, { ReactNode } from "react";

const OrdersGrid = ({ children }: { children: ReactNode }) => {
  return (
    <div className="w-full h-auto grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-8  lg:grid-cols-3  xl:gap-x-8 xl:gap-y-10">
      {children}
    </div>
  );
};

export default OrdersGrid;
