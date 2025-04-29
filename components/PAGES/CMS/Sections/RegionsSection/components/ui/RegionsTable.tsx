import React, { useState } from 'react';
import { LoaderSmall } from '../../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../../Shared/Table/ui/UniversalTable';
import { useGetAllCitiesQuery } from '../api/RegionsApi';
import { headers } from '../model/headers';
import { City } from '../model/types';
import RegionRow from './RegionRow/RegionRow';

const RegionsTable = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const { data: Response, isLoading } = useGetAllCitiesQuery({
    page,
    size: rowsPerPage,
  });

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <>
      {isLoading ? (
        <LoaderSmall />
      ) : (
        <UniversalTable
          headers={headers}
          titleTable="Регионы"
          ariaLable="Cities table"
          labelRowsPerPage="Городов на странице"
          rows={Response?.cities ?? []}
          renderRow={(city) => <RegionRow city={city as City} />}
          emptyRows={0}
          rowsPerPage={rowsPerPage}
          page={page}
          totalRows={Response?.size ?? 0}
          count={headers.length}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </>
  );
};

export default RegionsTable;
