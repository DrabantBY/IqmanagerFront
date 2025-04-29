import React from 'react';
import ModerationPostsTable from './components/ModerationPostsTable/ui/ModerationPostsTable';

function ModerationSection() {
  return (
    <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
      <ModerationPostsTable />
    </section>
  );
}

export default ModerationSection;
