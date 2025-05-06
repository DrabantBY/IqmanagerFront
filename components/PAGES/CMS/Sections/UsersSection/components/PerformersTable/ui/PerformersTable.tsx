import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../../../../../store/store';
import { LoaderSmall } from '../../../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../../../Shared/Table/ui/UniversalTable';
import PerformerFilter from '../../PerformersFilter/ui/PerformersFilter';
import { useGetAllPerformersQuery } from '../api/AppPerformersTableApi';
import { headers } from '../model/headers';
import { PerformerI } from '../model/types';
import PerformerRow from './PerformerRow/PerformerRow';

const PerformersTable: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const cmsState = useSelector((state: AppState) => state.CMS);
  const filteredPerformers = cmsState.filteredPerformers;
  const isPerformerFiltersApplied = cmsState.isPerformerFiltersApplied;

  const {
    data: serverPerformersResponse,
    isLoading,
    refetch,
  } = useGetAllPerformersQuery(
    {
      page,
      size: rowsPerPage,
    },
    {
      skip: isPerformerFiltersApplied,
      refetchOnMountOrArgChange: true,
    },
  );

  const allPerformers = serverPerformersResponse?.performer || [];
  const allPerformersSize = serverPerformersResponse?.size || 0;

  const performers =
    isPerformerFiltersApplied && filteredPerformers
      ? filteredPerformers.performer || []
      : allPerformers;
  const totalPerformersSize =
    isPerformerFiltersApplied && filteredPerformers
      ? filteredPerformers.size || 0
      : allPerformersSize;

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
      <PerformerFilter rowsPerPage={rowsPerPage} page={page} />
      {isLoading ? (
        <LoaderSmall />
      ) : (
        <UniversalTable
          headers={headers}
          titleTable="Исполнители"
          ariaLable="Performers table"
          labelRowsPerPage="Исполнителей на странице"
          rows={performers}
          renderRow={(performer) => (
            <PerformerRow
              performer={performer as PerformerI}
              refetch={refetch}
            />
          )}
          emptyRows={0}
          rowsPerPage={rowsPerPage}
          page={page}
          totalRows={totalPerformersSize}
          count={headers.length}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </>
  );
};

export default PerformersTable;
