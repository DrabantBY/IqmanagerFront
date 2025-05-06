import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { AppState } from '../../../../../../../../store/store';
import { LoaderSmall } from '../../../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../../../Shared/Table/ui/UniversalTable';
import UsersFilter from '../../UsersFilter/ui/UsersFilter';
import { useGetAllUsersQuery } from '../api/UsersTableApi';
import { headers } from '../model/headers';
import { UserI } from '../model/types';
import UserRow from './UserRow/UserRow';

const UsersTable: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const cmsState = useSelector((state: AppState) => state.CMS);
  const filteredUsers = cmsState.filteredUsers;
  const isUserFiltersApplied = cmsState.isUserFiltersApplied;

  const {
    data: serverUsersResponse,
    isLoading,
    refetch,
  } = useGetAllUsersQuery(
    {
      page,
      size: rowsPerPage,
    },
    {
      skip: isUserFiltersApplied,
      refetchOnMountOrArgChange: true,
    },
  );

  const allUsers = serverUsersResponse?.users || [];
  const allUsersSize = serverUsersResponse?.size || 0;

  const users =
    isUserFiltersApplied && filteredUsers
      ? filteredUsers.users || []
      : allUsers;
  const totalUsersSize =
    isUserFiltersApplied && filteredUsers
      ? filteredUsers.size || 0
      : allUsersSize;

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
      <UsersFilter rowsPerPage={rowsPerPage} page={page} />
      {isLoading ? (
        <LoaderSmall />
      ) : (
        <UniversalTable
          headers={headers}
          titleTable="Заказчики"
          ariaLable="Users table"
          labelRowsPerPage="Заказчиков на странице"
          rows={users}
          renderRow={(user) => (
            <UserRow user={user as UserI} refetch={refetch} />
          )}
          emptyRows={0}
          rowsPerPage={rowsPerPage}
          page={page}
          totalRows={totalUsersSize}
          count={headers.length}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </>
  );
};

export default UsersTable;
