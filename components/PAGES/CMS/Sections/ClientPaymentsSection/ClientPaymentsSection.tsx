import React from 'react';
import ClientPaymentsTable from './components/PaymentsFromClientsTable/ui/ClientPaymentsTable';

function ClientPaymentsSection() {
  return (
    <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
      <ClientPaymentsTable />
    </section>
  );
}

export default ClientPaymentsSection;
