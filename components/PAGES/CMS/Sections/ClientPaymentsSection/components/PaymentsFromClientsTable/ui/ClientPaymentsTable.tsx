import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../../../../../store/store';
import { LoaderSmall } from '../../../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../../../Shared/Table/ui/UniversalTable';
import PaymentsFromClientsFilters from '../../PaymentsFromClientsFilters/ui/PaymentsFromClientsFilters';
import { useGetAllClientsPaymentsQuery } from '../api/PaymentsFromClientsApi';
import { headers } from '../model/headers';
import PaymentRow from './PaymentRow/PaymentRow';

const ClientPaymentsTable: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const cmsState = useSelector((state: AppState) => state.CMS);
  const filteredPaymentsFromClient = cmsState.filteredPaymentsFromClient;
  const isPaymentsFromClientFilteresApplied =
    cmsState.isPaymentsFromClientFilteresApplied;

  const { data: serverClientsPaymentsResponse, isFetching } =
    useGetAllClientsPaymentsQuery(
      {
        page,
        size: rowsPerPage,
      },
      {
        skip: isPaymentsFromClientFilteresApplied,
        refetchOnMountOrArgChange: true,
      },
    );

  const allPayments = serverClientsPaymentsResponse?.payments || [];
  const totalPaymentsSize = serverClientsPaymentsResponse?.size || 0;

  const payments =
    isPaymentsFromClientFilteresApplied && filteredPaymentsFromClient
      ? filteredPaymentsFromClient.payments || []
      : allPayments;

  const totalPerformerPaymentsSize =
    isPaymentsFromClientFilteresApplied && filteredPaymentsFromClient
      ? filteredPaymentsFromClient.size || 0
      : totalPaymentsSize;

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
      <PaymentsFromClientsFilters rowsPerPage={rowsPerPage} page={page} />
      {isFetching ? (
        <LoaderSmall />
      ) : (
        <>
          <UniversalTable
            headers={headers}
            titleTable="Платежи"
            ariaLable="payments from clients table"
            labelRowsPerPage="Платежей на странице"
            rows={payments}
            renderRow={(payment) => <PaymentRow payment={payment} />}
            emptyRows={0}
            rowsPerPage={rowsPerPage}
            page={page}
            totalRows={totalPerformerPaymentsSize}
            count={headers.length}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </>
      )}
    </>
  );
};

export default ClientPaymentsTable;
