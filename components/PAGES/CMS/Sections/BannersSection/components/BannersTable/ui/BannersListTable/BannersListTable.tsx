import React, { useState } from 'react';
import { LoaderSmall } from '../../../../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../../../../Shared/Table/ui/UniversalTable';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch, useSelector } from 'react-redux';
import {
  setBannerFormStatus,
  setSelectedBanner,
} from '../../../../../../../../../store/CMS/cmsSlice';
import { AppState } from '../../../../../../../../../store/store';
import { useGetAllBannersQuery } from '../../api/BannersTableApi';
import { BannerI } from '../../model/types';
import { headersBannersListTable } from '../../model/headersBannersListTable';
import BannersListRow from './BannersListRow/BannersListRow';

const BannersListTable: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const dispatch = useDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const bannerFormStatus = cmsState.bannerFormStatus;
  // const selectedBanner = cmsState.selectedBanner;

  const { data: allBanners = [], isLoading } = useGetAllBannersQuery();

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

  const handleCreateClick = () => {
    dispatch(setBannerFormStatus('create'));
  };

  const handleBannerRowClick = (banner: BannerI) => {
    if (bannerFormStatus !== 'update') {
      dispatch(setBannerFormStatus('update'));
      dispatch(setSelectedBanner(banner));
    } else {
      dispatch(setSelectedBanner(banner));
    }
  };

  return (
    <>
      {isLoading ? (
        <LoaderSmall />
      ) : (
        <article className="flex justify-between gap-3">
          <UniversalTable
            headers={headersBannersListTable}
            titleTable="Баннеры"
            ariaLable="Banners table"
            labelRowsPerPage="Баннеров на странице"
            rows={allBanners.slice(
              page * rowsPerPage,
              page * rowsPerPage + rowsPerPage,
            )}
            renderRow={(banner) => (
              <BannersListRow
                banner={banner}
                onClick={() => handleBannerRowClick(banner)}
              />
            )}
            emptyRows={0}
            rowsPerPage={rowsPerPage}
            page={page}
            totalRows={allBanners.length}
            count={headersBannersListTable.length}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
          <div>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              className="bg-slate-600"
              onClick={handleCreateClick}
            >
              Создать
            </Button>
          </div>
        </article>
      )}
    </>
  );
};

export default BannersListTable;
