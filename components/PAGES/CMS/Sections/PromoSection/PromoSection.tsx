import React from 'react';
import PromoFormWrapper from './components/PromoTable/ui/PromoFormWrapper/PromoFormWrapper';
import PromoList from './components/PromoTable/ui/PromoList/PromoList';

function PromoSection() {
  return (
    <section className="flex gap-5 w-full boldText font-bold flex-col lg:flex-row">
      <PromoList />
      <PromoFormWrapper />
    </section>
  );
}

export default PromoSection;
