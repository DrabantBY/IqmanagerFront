import React from 'react'
import BannersWrapper from './components/BannersTable/ui/BannersForm/BannersWrapper'
import BannersListTable from './components/BannersTable/ui/BannersListTable/BannersListTable'


function BannersSection() {

    return (
      <section className="flex flex-col gap-5 w-full justify-between boldText font-bold">
        <BannersListTable />
        <BannersWrapper />
      </section>
    )
}

export default BannersSection
