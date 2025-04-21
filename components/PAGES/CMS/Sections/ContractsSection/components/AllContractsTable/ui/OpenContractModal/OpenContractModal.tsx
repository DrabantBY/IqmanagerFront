import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AppState } from '../../../../../../../../../store/store';
import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { setOpenContractId } from '../../../../../../../../../store/CMS/cmsSlice';
import ContractData from './ContractData';
import { useCheckDataContractMutation } from '../../api/AllContractsTableApi';
import { LoaderMain } from '../../../../../../../../UI/Loaders/LoaderMain';

interface Props {
  page: number;
  size: number;
}
const OpenContractModal: React.FC<Props> = ({ page, size }) => {
  const dispatch = useDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const openContractId = cmsState.openContractId;
  const [checkDataContract, { data, isLoading, error }] =
    useCheckDataContractMutation();
  const [isDialogOpen, setDialogOpen] = useState(false);

  const handleDialogClose = () => {
    setDialogOpen(false);
    dispatch(setOpenContractId(null));
  };

  useEffect(() => {
    if (openContractId) {
      setDialogOpen(true);
      checkDataContract(openContractId);
    } else {
      setDialogOpen(false);
    }
  }, [openContractId, checkDataContract]);

  return (
    <Dialog
      open={isDialogOpen}
      onClose={handleDialogClose}
      fullWidth
      maxWidth="lg"
    >
      <DialogTitle>
        {'Заявка на контракт'}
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
            <ContractData
              page={page}
              size={size}
              contract={data}
              handleDialogClose={handleDialogClose}
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OpenContractModal;
