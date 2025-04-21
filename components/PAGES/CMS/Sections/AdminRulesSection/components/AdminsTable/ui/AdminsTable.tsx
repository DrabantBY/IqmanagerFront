import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LoaderSmall } from '../../../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../../../Shared/Table/ui/UniversalTable';
import { useGetAllAdminsQuery } from '../api/AdminsTable';
import { headers } from '../model/headers';
import AdminRow from './AdminRow/AdminRow';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import { AdminI } from '../model/types';
import { AppState } from '../../../../../../../../store/store';
import {
  setAdminRulesStatus,
  setSelectedAdmin,
} from '../../../../../../../../store/CMS/cmsSlice';

const AdminsTable: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const dispatch = useDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const adminStatus = cmsState.adminStatus;

  const { data: admins = [], isFetching } = useGetAllAdminsQuery();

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

  const handleAdminAdd = () => {
    dispatch(setAdminRulesStatus('create'));
  };

  const handleEditAdminClick = (admin: AdminI) => {
    if (adminStatus !== 'update') {
      dispatch(setAdminRulesStatus('update'));
      dispatch(setSelectedAdmin(admin));
    } else {
      dispatch(setSelectedAdmin(admin));
    }
  };

  return (
    <>
      {isFetching ? (
        <LoaderSmall />
      ) : (
        <article className="flex justify-between gap-3">
          <UniversalTable
            headers={headers}
            titleTable="Администраторы"
            ariaLable="admins table"
            labelRowsPerPage="Администраторов на странице"
            rows={admins.slice(
              page * rowsPerPage,
              page * rowsPerPage + rowsPerPage,
            )}
            renderRow={(admin) => (
              <AdminRow
                admin={admin as AdminI}
                onEditRoles={() => handleEditAdminClick(admin)}
              />
            )}
            emptyRows={0}
            rowsPerPage={rowsPerPage}
            page={page}
            totalRows={admins.length}
            count={headers.length}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
          <div>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              className="bg-slate-600"
              onClick={handleAdminAdd}
            >
              Добавить администратора
            </Button>
          </div>
        </article>
      )}
    </>
  );
};

export default AdminsTable;
