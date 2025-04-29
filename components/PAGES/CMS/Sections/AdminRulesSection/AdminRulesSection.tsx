import React from 'react';
import AdminsTable from './components/AdminsTable/ui/AdminsTable';
import AdminWrapper from './components/AdminWrapper/AdminWrapper';

function AdminRulesSection() {
  return (
    <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
      <AdminsTable />
      <AdminWrapper />
    </section>
  );
}

export default AdminRulesSection;
