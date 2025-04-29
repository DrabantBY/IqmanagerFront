import React, { useState } from 'react';
import { LoaderSmall } from '../../../../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../../../../Shared/Table/ui/UniversalTable';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useGetAllPromoQuery } from '../../api/PromoTableApi';
import { headersPromoList } from '../../model/headersPromoList';
import PromoListRow from './PromoListRow/PromoListRow';
import { useDispatch, useSelector } from 'react-redux';
import {
  setPromoFormStatus,
  setSelectedPromo,
} from '../../../../../../../../../store/CMS/cmsSlice';
import { PromoI } from '../../model/types';
import { AppState } from '../../../../../../../../../store/store';

const PromoList: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const dispatch = useDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const promoFormStatus = cmsState.promoFormStatus;
  // const selectedPromo = cmsState.selectedPromo;

  const { data: allPromos = [], isLoading } = useGetAllPromoQuery();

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
    dispatch(setPromoFormStatus('create'));
  };

  const handlePromoRowClick = (promo: PromoI) => {
    if (promoFormStatus !== 'update') {
      dispatch(setPromoFormStatus('update'));
      dispatch(setSelectedPromo(promo));
    } else {
      dispatch(setSelectedPromo(promo));
    }
  };

  return (
    <>
      {isLoading ? (
        <LoaderSmall />
      ) : (
        <article className="flex justify-between gap-3">
          <UniversalTable
            headers={headersPromoList}
            titleTable="Промо акции"
            ariaLable="Promos table"
            labelRowsPerPage="Акций на странице"
            rows={allPromos.slice(
              page * rowsPerPage,
              page * rowsPerPage + rowsPerPage,
            )}
            renderRow={(promo) => (
              <PromoListRow
                promo={promo}
                onClick={() => handlePromoRowClick(promo)}
              />
            )}
            emptyRows={0}
            rowsPerPage={rowsPerPage}
            page={page}
            totalRows={allPromos.length}
            count={headersPromoList.length}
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

export default PromoList;
