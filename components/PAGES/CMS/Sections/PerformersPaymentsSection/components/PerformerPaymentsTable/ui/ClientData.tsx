import React from 'react';
import { Card, CardContent, Typography, Grid, Divider } from '@mui/material';
import type { ClientData } from '../model/types';
import { LegalStatusEnum } from '../../../../ContractsSection/components/AllContractsTable/model/types';

interface ClientDataProps {
  client: ClientData;
  handleDialogClose: () => void;
}

const ClientData: React.FC<ClientDataProps> = ({
  client,
  handleDialogClose,
}) => {
  return (
    <Card sx={{ minWidth: 700, padding: 5 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Личные данные
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            {client.fullName && (
              <Typography variant="body1">
                <strong>Полное имя:</strong> {client.fullName}
              </Typography>
            )}
            {client.name && (
              <Typography variant="body1">
                <strong>Имя:</strong> {client.name}
              </Typography>
            )}
            {client.lastName && (
              <Typography variant="body1">
                <strong>Фамилия:</strong> {client.lastName}
              </Typography>
            )}
            {client.patronymic && (
              <Typography variant="body1">
                <strong>Отчество:</strong> {client.patronymic}
              </Typography>
            )}
            {client.phone && (
              <Typography variant="body1">
                <strong>Телефон:</strong> {client.phone}
              </Typography>
            )}
            {client.web && (
              <Typography variant="body1">
                <strong>Веб-сайт:</strong> {client.web}
              </Typography>
            )}
            {client.phoneOrg && (
              <Typography variant="body1">
                <strong>Телефон организации:</strong> {client.phoneOrg}
              </Typography>
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            {client.country && (
              <Typography variant="body1">
                <strong>Страна:</strong> {client.country}
              </Typography>
            )}
            {client.region && (
              <Typography variant="body1">
                <strong>Регион:</strong> {client.region}
              </Typography>
            )}
            {client.inn && (
              <Typography variant="body1">
                <strong>ИНН:</strong> {client.inn}
              </Typography>
            )}
            {client.organisationAddress && (
              <Typography variant="body1">
                <strong>Адрес организации:</strong> {client.organisationAddress}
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
            {client.series && (
              <Typography variant="body1">
                <strong>Серия:</strong> {client.series}
              </Typography>
            )}
            {client.number && (
              <Typography variant="body1">
                <strong>Номер:</strong> {client.number}
              </Typography>
            )}
            {client.whoIssued && (
              <Typography variant="body1">
                <strong>Кем выдан:</strong> {client.whoIssued}
              </Typography>
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            {client.whenIssued && (
              <Typography variant="body1">
                <strong>Когда выдан:</strong> {client.whenIssued}
              </Typography>
            )}
            {client.unitCode && (
              <Typography variant="body1">
                <strong>Код подразделения:</strong> {client.unitCode}
              </Typography>
            )}
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Банковские реквизиты
        </Typography>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            {client.bank && (
              <Typography variant="body1">
                <strong>Банк:</strong> {client.bank}
              </Typography>
            )}
            {client.bik && (
              <Typography variant="body1">
                <strong>БИК:</strong> {client.bik}
              </Typography>
            )}
            {client.settlementAccount && (
              <Typography variant="body1">
                <strong>Расчетный счет:</strong> {client.settlementAccount}
              </Typography>
            )}
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            {client.correspondentAccount && (
              <Typography variant="body1">
                <strong>Корреспондентский счет:</strong>{' '}
                {client.correspondentAccount}
              </Typography>
            )}
            {client.bankAddress && (
              <Typography variant="body1">
                <strong>Адрес банка:</strong> {client.bankAddress}
              </Typography>
            )}
            {client.cardNumber && (
              <Typography variant="body1">
                <strong>Номер карты:</strong> {client.cardNumber}
              </Typography>
            )}
            {client.cardHolderFio && (
              <Typography variant="body1">
                <strong>ФИО держателя карты:</strong> {client.cardHolderFio}
              </Typography>
            )}
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Typography variant="h6" gutterBottom>
          Дополнительные данные
        </Typography>
        <Grid container spacing={2}>
          <Grid size={12}>
            {client.legalStatus && (
              <Typography variant="body1">
                <strong>Юридический статус:</strong>{' '}
                {LegalStatusEnum[client.legalStatus] ?? client.legalStatus}
              </Typography>
            )}
            {client.numberContract && (
              <Typography variant="body1">
                <strong>Номер контракта:</strong> {client.numberContract}
              </Typography>
            )}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default ClientData;
