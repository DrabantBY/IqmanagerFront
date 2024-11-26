import React from 'react';
import TemplatesListTable from './ui/TemplatesListTable';

function TemplatesSection() {
  return (
    <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
      <TemplatesListTable />
    </section>
  );
}

export default TemplatesSection;
