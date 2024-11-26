import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { AppState } from '../../../../../../../../store/store';
import { setOpenTransactionId } from '../../../../../../../../store/CMS/cmsSlice';
import { LoaderMain } from '../../../../../../../UI/Loaders/LoaderMain';
import ClientData from './ClientData';
import { useGetBankPassportIndividualDetailsByPaymentIdQuery } from '../api/PerformerPaymentsApi';

type Props = {
  page: number;
  size: number;
};

const OpenPaymentModal: React.FC<Props> = ({ page, size }) => {
  const dispatch = useDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const openTransactionId = cmsState.openTransactionId;

  const { data, isLoading, error } = useGetBankPassportIndividualDetailsByPaymentIdQuery(
    { paymentId: openTransactionId },
    {
      skip: openTransactionId === null,
    }
  );

  const [isDialogOpen, setDialogOpen] = useState(false);

  const handleDialogClose = () => {
    setDialogOpen(false);
    dispatch(setOpenTransactionId(null));
  };

  useEffect(() => {
    if (openTransactionId) {
      setDialogOpen(true);
    } else {
      setDialogOpen(false);
    }
  }, [openTransactionId]);

  return (
    <Dialog
      open={isDialogOpen}
      onClose={handleDialogClose}
      fullWidth
      maxWidth="lg"
    >
      <DialogTitle>
        {'Информация о клиенте'}
        <IconButton
          aria-label="close"
          onClick={handleDialogClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <div className="promo-form-wrapper">
          {isLoading && <LoaderMain />}
          {error && <p>Ошибка: {(error as Error).message}</p>}
          {data && (
            <ClientData
              client={data}
              handleDialogClose={handleDialogClose}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OpenPaymentModal;
