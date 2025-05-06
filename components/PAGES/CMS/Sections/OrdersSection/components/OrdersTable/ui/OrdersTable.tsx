import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../../../../../store/store';
import { LoaderSmall } from '../../../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../../../Shared/Table/ui/UniversalTable';
import OrdersFilter from '../../OrdersFilters/ui/OrdersFilter';
import { useGetAllOrdersQuery } from '../api/OrdersTableApi';
import { headers } from '../model/headers';
import { OrderI } from '../model/types';
import OrderRow from './OrderRow/OrderRow';

const OrdersTable: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const cmsState = useSelector((state: AppState) => state.CMS);
  const filteredOrders = cmsState.filteredOrders;
  const isOrdersFiltersApplied = cmsState.isOrdersFiltersApplied;

  const { data: serverOrdersResponse, isLoading } = useGetAllOrdersQuery(
    {
      page,
      size: rowsPerPage,
    },
    {
      skip: isOrdersFiltersApplied,
      refetchOnMountOrArgChange: true,
    },
  );

  const allOrders = serverOrdersResponse?.orderElements || [];
  const allOrdersSize = serverOrdersResponse?.size || 0;

  const orders =
    isOrdersFiltersApplied && filteredOrders
      ? filteredOrders.orderElements
      : allOrders;

  const totalOrdersSize =
    isOrdersFiltersApplied && filteredOrders
      ? filteredOrders.size
      : allOrdersSize;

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
      <OrdersFilter rowsPerPage={rowsPerPage} page={page} />
      {isLoading ? (
        <LoaderSmall />
      ) : (
        <UniversalTable
          headers={headers}
          titleTable="Заказы"
          ariaLable="Orders table"
          labelRowsPerPage="Заказов на странице"
          rows={orders}
          renderRow={(order) => <OrderRow order={order as OrderI} />}
          emptyRows={0}
          rowsPerPage={rowsPerPage}
          page={page}
          totalRows={totalOrdersSize}
          count={headers.length}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </>
  );
};

export default OrdersTable;
