import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  TextField,
  Grid,
  Divider,
  Dialog,
  DialogContent,
} from '@mui/material';
import { IContract, LegalStatusEnum } from '../../model/types';
import {
  useAddDataContractMutation,
  useGetAllContractsQuery,
  useRejectContractMutation,
} from '../../api/AllContractsTableApi';
import { ADMIN_SERVER_BASE } from '../../../../../../../../../consts/url';

interface ContractDataProps {
  contract: IContract;
  page: number;
  size: number;
  handleDialogClose: () => void;
}

const ContractData: React.FC<ContractDataProps> = ({
  contract,
  handleDialogClose,
  page,
  size,
}) => {
  const [rejectContract] = useRejectContractMutation();
  const [addDataContract] = useAddDataContractMutation();
  const [showRejectField, setShowRejectField] = useState(false);
  const [rejectionMessage, setRejectionMessage] = useState('');
  const { refetch } = useGetAllContractsQuery({
    page,
    size,
  });
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const handleImageClick = (imageSrc) => {
    setSelectedImage(imageSrc);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage('');
  };

  const handleRejectContract = async () => {
    try {
      await rejectContract({ id: contract.id, message: rejectionMessage });
      refetch();
      handleDialogClose();
    } catch (error) {
      console.error('Ошибка при отклонении контракта:', error);
    }
  };

  const handleApproveContract = async () => {
    try {
      await addDataContract(contract.id);
      refetch();
      handleDialogClose();
    } catch (error) {
      console.error('Ошибка при оформлении контракта:', error);
    }
  };

  return (
    <Card sx={{ minWidth: 700, padding: 5 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Данные об исполнителе
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            {contract.fullName && (
              <Typography variant="body1">
                <strong>Полное имя:</strong> {contract.fullName}
              </Typography>
            )}
            {contract.phone && (
              <Typography variant="body1">
                <strong>Телефон:</strong> {contract.phone}
              </Typography>
            )}
            {contract.mail && (
              <Typography variant="body1">
                <strong>Email:</strong> {contract.mail}
              </Typography>
            )}
            {contract.inn && (
              <Typography variant="body1">
                <strong>ИНН:</strong> {contract.inn}
              </Typography>
            )}
            {contract.legalStatus && (
              <Typography variant="body1">
                <strong>Юридический статус:</strong>{' '}
                {
                  LegalStatusEnum[
                    contract.legalStatus as keyof typeof LegalStatusEnum
                  ]
                }
              </Typography>
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            {contract.country && (
              <Typography variant="body1">
                <strong>Страна:</strong> {contract.country}
              </Typography>
            )}
            {contract.region && (
              <Typography variant="body1">
                <strong>Регион:</strong> {contract.region}
              </Typography>
            )}
            {contract.activities && (
              <Typography variant="body1">
                <strong>Деятельность:</strong> {contract.activities}
              </Typography>
            )}
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Данные о контракте
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            {contract.numberContract && (
              <Typography variant="body1">
                <strong>Номер контракта:</strong> {contract.numberContract}
              </Typography>
            )}
            {contract.contractKind && (
              <Typography variant="body1">
                <strong>Тип контракта:</strong> {contract.contractKind}
              </Typography>
            )}
            {contract.type && (
              <Typography variant="body1">
                <strong>Статус:</strong> {contract.type}
              </Typography>
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            {contract.dateConclusion && (
              <Typography variant="body1">
                <strong>Дата заключения:</strong>{' '}
                {new Date(contract.dateConclusion).toLocaleDateString()}
              </Typography>
            )}
            {contract.id && (
              <Typography variant="body1">
                <strong>ID:</strong> {contract.id}
              </Typography>
            )}
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Паспортные данные
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            {contract.address && (
              <Typography variant="body1">
                <strong>Адрес проживания:</strong> {contract.address}
              </Typography>
            )}
            {contract.series && (
              <Typography variant="body1">
                <strong>Серия паспорта:</strong> {contract.series}
              </Typography>
            )}
            {contract.number && (
              <Typography variant="body1">
                <strong>Номер паспорта:</strong> {contract.number}
              </Typography>
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            {contract.whenIssued && (
              <Typography variant="body1">
                <strong>Когда выдан:</strong> {contract.whenIssued}
              </Typography>
            )}
            {contract.whoIssued && (
              <Typography variant="body1">
                <strong>Кем выдан:</strong> {contract.whoIssued}
              </Typography>
            )}
            {contract.unitCode && (
              <Typography variant="body1">
                <strong>Код подразделения:</strong> {contract.unitCode}
              </Typography>
            )}
            {contract.registrationAddress && (
              <Typography variant="body1">
                <strong>Адрес регистрации:</strong>{' '}
                {contract.registrationAddress}
              </Typography>
            )}
          </Grid>
        </Grid>

        {contract.bank && (
          <>
            <Divider sx={{ my: 3 }} />
            <Typography variant="h6" gutterBottom>
              Банковские реквизиты
            </Typography>
            <Grid container spacing={2}>
              <Grid size={{ xs: 12 }}>
                {contract.bank && (
                  <Typography variant="body1">
                    <strong>Банк:</strong> {contract.bank}
                  </Typography>
                )}
                {contract.bik && (
                  <Typography variant="body1">
                    <strong>БИК:</strong> {contract.bik}
                  </Typography>
                )}
                {contract.correspondentAccount && (
                  <Typography variant="body1">
                    <strong>Корр. счет:</strong> {contract.correspondentAccount}
                  </Typography>
                )}
                {contract.kpp && (
                  <Typography variant="body1">
                    <strong>КПП:</strong> {contract.kpp}
                  </Typography>
                )}
                {contract.settlementAccount && (
                  <Typography variant="body1">
                    <strong>Номер счета:</strong> {contract.settlementAccount}
                  </Typography>
                )}
              </Grid>
            </Grid>
          </>
        )}

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Документы
        </Typography>
        <Box mt={2}>
          <Grid container spacing={2}>
            {contract.passportMain && (
              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography variant="body2">
                  Фото главной страницы паспорта:
                </Typography>
                <img
                  src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${contract.passportMain}`}
                  alt="Паспорт основной"
                  className="rounded-md w-[300px] cursor-pointer"
                  onClick={() =>
                    handleImageClick(
                      `${ADMIN_SERVER_BASE}/api/downloadImage?key=${contract.passportMain}`,
                    )
                  }
                />
              </Grid>
            )}
            {contract.passportRegistration && (
              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography variant="body2">
                  Фото страницы с регистрацией:
                </Typography>
                <img
                  src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${contract.passportRegistration}`}
                  alt="Паспорт регистрация"
                  className="rounded-md w-[300px] cursor-pointer"
                  onClick={() =>
                    handleImageClick(
                      `${ADMIN_SERVER_BASE}/api/downloadImage?key=${contract.passportRegistration}`,
                    )
                  }
                />
              </Grid>
            )}
            {contract.passportWithPerson && (
              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography variant="body2">Фото с паспортом</Typography>
                <img
                  src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${contract.passportWithPerson}`}
                  alt="Паспорт с фото"
                  className="rounded-md w-[300px] cursor-pointer"
                  onClick={() =>
                    handleImageClick(
                      `${ADMIN_SERVER_BASE}/api/downloadImage?key=${contract.passportWithPerson}`,
                    )
                  }
                />
              </Grid>
            )}
            {contract.signature && (
              <Grid size={{ xs: 12, sm: 4 }}>
                <Typography variant="body2">Подпись:</Typography>
                <img
                  src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${contract.signature}`}
                  alt="Подпись"
                  className="rounded-md w-[300px] cursor-pointer"
                  onClick={() =>
                    handleImageClick(
                      `${ADMIN_SERVER_BASE}/api/downloadImage?key=${contract.signature}`,
                    )
                  }
                />
              </Grid>
            )}
          </Grid>

          <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
            <DialogContent>
              <img
                src={selectedImage}
                alt={'Увеличенное изображение'}
                className="rounded-md w-[700px]"
              />
            </DialogContent>
          </Dialog>
        </Box>

        {contract.type !== 'Оформлен' &&
          !contract.type.startsWith('Отклонено') && (
            <Box mt={3} display="flex" justifyContent="space-between">
              <Button
                variant="contained"
                color="success"
                onClick={handleApproveContract}
                className="bg-green-600"
              >
                Оформить договор
              </Button>
              <Button
                variant="contained"
                color="error"
                onClick={() => setShowRejectField(!showRejectField)}
                className="bg-red-600"
              >
                Отклонить договор
              </Button>
            </Box>
          )}

        {showRejectField && (
          <Box mt={2}>
            <TextField
              label="Причина отказа"
              multiline
              rows={3}
              fullWidth
              value={rejectionMessage}
              onChange={(e) => setRejectionMessage(e.target.value)}
            />
            <Box mt={2} display="flex" justifyContent="flex-end">
              <Button
                variant="contained"
                color="primary"
                onClick={handleRejectContract}
                disabled={!rejectionMessage.trim()}
                className="bg-red-600"
              >
                Подтвердить отклонение
              </Button>
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default ContractData;
