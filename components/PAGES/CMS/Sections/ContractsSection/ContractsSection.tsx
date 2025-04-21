import React from 'react';
import AllAnnexTable from './components/AllAnnexTable/ui/AllAnnexTable';
import AllContractsTable from './components/AllContractsTable/ui/AllContractsTable';

function ContractsSection() {
  return (
    <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
      <AllContractsTable />
      <AllAnnexTable />
    </section>
  );
}

export default ContractsSection;
