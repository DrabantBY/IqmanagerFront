import React, { useState } from 'react';
import { useGetAllContractsQuery } from '../api/AllContractsTableApi';
import { headers } from '../model/headers';
import ContractRow from './ContractRow/ContractRow';
import { AppState } from '../../../../../../../../store/store';
import { useSelector } from 'react-redux';
import UniversalTable from '../../../../../Shared/Table/ui/UniversalTable';
import { LoaderSmall } from '../../../../../../../UI/Loaders/LoaderSmall';
import OpenContractModal from './OpenContractModal/OpenContractModal';
import ContractsFilterForm from '../../ContractsFilterForm/ui/ContractsFilterForm';

const AllContractsTable: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const cmsState = useSelector((state: AppState) => state.CMS);
  const filteredContracts = cmsState.filteredContracts;
  const isContractFiltersApplied = cmsState.isContractFiltersApplied;

  const { data: serverContractsResponse, isFetching } = useGetAllContractsQuery(
    {
      page,
      size: rowsPerPage,
    },
    {
      skip: isContractFiltersApplied,
      refetchOnMountOrArgChange: true,
    },
  );

  const allContracts = serverContractsResponse?.contracts || [];
  const totalContractsSize =
    isContractFiltersApplied && filteredContracts
      ? filteredContracts.size || 0
      : serverContractsResponse?.size || 0;

  const contracts =
    isContractFiltersApplied && filteredContracts
      ? filteredContracts.contracts || []
      : allContracts;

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
      <ContractsFilterForm rowsPerPage={rowsPerPage} page={page} />
      {isFetching ? (
        <LoaderSmall />
      ) : (
        <>
          <UniversalTable
            headers={headers}
            titleTable="Договоры"
            ariaLable="contracts table"
            labelRowsPerPage="Договоров на странице"
            rows={contracts}
            renderRow={(contract) => <ContractRow contract={contract} />}
            emptyRows={0}
            rowsPerPage={rowsPerPage}
            page={page}
            totalRows={totalContractsSize}
            count={headers.length}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
          <OpenContractModal page={page} size={rowsPerPage} />
        </>
      )}
    </>
  );
};

export default AllContractsTable;
