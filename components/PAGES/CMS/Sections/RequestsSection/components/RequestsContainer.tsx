import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../../../store/store';
import { ErorrComponent } from '../../../../../UI/ErrorComponent/ErorrComponent';
import { LoaderSmall } from '../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../Shared/Table/ui/UniversalTable';
import { useGetRequestsQuery } from '../api/requestsApi';
import { headers } from '../model/const/headers';
import RequestRow from './RequestRow';
import RequestsFilterForm from './RequestsFilterForm';
import ShowRequest from './ShowRequest';

const RequestsContainer = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const filteredRequests = useSelector(
    (state: AppState) => state.CMS.filteredRequests,
  );
  const isRequestsFiltersApplied = useSelector(
    (state: AppState) => state.CMS.isRequestsFiltersApplied,
  );

  const {
    data: serverRequestsResponse,
    isFetching,
    error,
    refetch,
  } = useGetRequestsQuery(
    {
      page,
      size: rowsPerPage,
    },
    {
      skip: isRequestsFiltersApplied,
      refetchOnMountOrArgChange: true,
    },
  );

  if (error) {
    <ErorrComponent>Произошла ошибка при загрузке заявок</ErorrComponent>;
  }


  const allRequests = serverRequestsResponse?.requests || [];
  const safeFilteredRequests = filteredRequests ?? { size: 0, requests: [] };

  const totalRequestsSize = isRequestsFiltersApplied
    ? safeFilteredRequests.size
    : serverRequestsResponse?.size ?? 0;
  
  const requests = isRequestsFiltersApplied
    ? safeFilteredRequests.requests
    : allRequests;
  
  const phones = serverRequestsResponse?.requests.map((request) => request.phone) || [];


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
      <RequestsFilterForm
        rowsPerPage={rowsPerPage}
        page={page}
        phones={phones}
      />
      {isFetching ? (
        <LoaderSmall />
      ) : (
        <>
          <UniversalTable
            headers={headers}
            titleTable="Заявки"
            ariaLable="requests table"
            labelRowsPerPage="Заявки на странице"
            rows={requests}
            renderRow={(request) => (
              <RequestRow request={request} refetch={refetch} />
            )}
            emptyRows={0}
            rowsPerPage={rowsPerPage}
            page={page}
            totalRows={totalRequestsSize}
            count={headers.length}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
          <ShowRequest />
        </>
      )}
    </>
  );
};

export default RequestsContainer;
