import React from 'react'
import PerformersTable from './components/PerformersTable/ui/PerformersTable'
import UsersTable from './components/UsersTable/ui/UsersTable'

function UsersSection() {

    return (
      <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
        <UsersTable />
        <PerformersTable />
      </section>
    )
}

export default UsersSection
