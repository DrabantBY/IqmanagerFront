import React, { useState } from 'react';
import UniversalTable from '../../../../../Shared/Table/ui/UniversalTable';
import { useGetAllAnnexesQuery } from '../api/AllAnnexTableApi';
import { headers } from '../model/headers';
import AnnexRow from './AnnexRow/AnnexRow';
import { LoaderSmall } from '../../../../../../../UI/Loaders/LoaderSmall';

const AllAnnexTable: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const { data: serverAnnexesResponse, isFetching } = useGetAllAnnexesQuery(
    {
      page,
      size: rowsPerPage,
    },
    {
      refetchOnMountOrArgChange: true,
    },
  );

  const allAnnexes = serverAnnexesResponse?.contractAnnexes || [];
  const totalAnnexsSize = serverAnnexesResponse?.size || 0;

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
      {isFetching ? (
        <LoaderSmall />
      ) : (
        <UniversalTable
          headers={headers}
          titleTable="Приложения"
          ariaLable="annex table"
          labelRowsPerPage="Приложений на странице"
          rows={allAnnexes}
          renderRow={(annex) => <AnnexRow annex={annex} />}
          emptyRows={0}
          rowsPerPage={rowsPerPage}
          page={page}
          totalRows={totalAnnexsSize}
          count={headers.length}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </>
  );
};

export default AllAnnexTable;
