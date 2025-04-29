import React from 'react';
import OrdersTable from './components/OrdersTable/ui/OrdersTable';

function OrdersSection() {
  return (
    <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
      <OrdersTable />
    </section>
  );
}

export default OrdersSection;
