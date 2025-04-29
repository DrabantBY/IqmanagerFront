import React from 'react';
import RegionsTable from './components/ui/RegionsTable';

function RegionsSection() {
  return (
    <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
      <RegionsTable />
    </section>
  );
}

export default RegionsSection;
