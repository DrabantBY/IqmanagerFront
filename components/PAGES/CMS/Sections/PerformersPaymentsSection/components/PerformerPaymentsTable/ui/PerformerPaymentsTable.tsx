import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../../../../../store/store';
import { LoaderSmall } from '../../../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../../../Shared/Table/ui/UniversalTable';
import PerformerPaymentsFilter from '../../PerformerPaymnetsFilters/ui/PerformerPaymentsFilters';
import { useGetAllPerformersPaymentsQuery } from '../api/PerformerPaymentsApi';
import { headers } from '../model/headers';
import OpenPaymentModal from './OpenPaymentModal';
import PaymentRow from './PaymentRow/PaymentRow';

const PerformerPaymentsTable: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const cmsState = useSelector((state: AppState) => state.CMS);
  const filteredPerformerPayments = cmsState.filteredPerformerPayments;
  const isPerformerPaymentsFiltersApplied =
    cmsState.isPerformerPaymentsFiltersApplied;

  const {
    data: serverPerformerPaymentsResponse,
    isFetching,
    refetch,
  } = useGetAllPerformersPaymentsQuery(
    {
      page,
      size: rowsPerPage,
    },
    {
      skip: isPerformerPaymentsFiltersApplied,
      refetchOnMountOrArgChange: true,
    },
  );

  const allPayments = serverPerformerPaymentsResponse?.payments || [];
  const totalPaymentsSize = serverPerformerPaymentsResponse?.size || 0;

  const payments =
    isPerformerPaymentsFiltersApplied && filteredPerformerPayments
      ? filteredPerformerPayments.payments || []
      : allPayments;
  const totalPerformerPaymentsSize =
    isPerformerPaymentsFiltersApplied && filteredPerformerPayments
      ? filteredPerformerPayments.size || 0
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
      <PerformerPaymentsFilter rowsPerPage={rowsPerPage} page={page} />
      {isFetching ? (
        <LoaderSmall />
      ) : (
        <>
          <UniversalTable
            headers={headers}
            titleTable="Список выполненных услуг на оплату исполнителям"
            ariaLable="payments for performers table"
            labelRowsPerPage="Платежей на странице"
            rows={payments}
            renderRow={(payment) => (
              <PaymentRow payment={payment} refetch={refetch} />
            )}
            emptyRows={0}
            rowsPerPage={rowsPerPage}
            page={page}
            totalRows={totalPerformerPaymentsSize}
            count={headers.length}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
          <OpenPaymentModal page={page} size={rowsPerPage} />
        </>
      )}
    </>
  );
};

export default PerformerPaymentsTable;
