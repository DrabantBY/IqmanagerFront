import React from 'react';
import PerformerPaymentsTable from './components/PerformerPaymentsTable/ui/PerformerPaymentsTable';

function PerformerPaymentsSection() {
  return (
    <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
      <PerformerPaymentsTable />
    </section>
  );
}

export default PerformerPaymentsSection;
