import React from 'react';
import SEOTable from './components/ui/SEOTable';

function SEOSection() {
  return (
    <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
      <SEOTable />
    </section>
  );
}

export default SEOSection;
