import TableCell from '@mui/material/TableCell';
import React from 'react';
import { PaymentClientI } from '../../model/types';

interface ClientPaymentRowPropsI {
  payment: PaymentClientI;
}

enum PaymentStatus {
  canceled = 'Отменен',
  succeeded = 'Успешный',
  pending = 'В ожидании',
}

function PaymentRow({ payment }: ClientPaymentRowPropsI) {
  return (
    <>
      <TableCell>{payment.orderId ?? ''}</TableCell>
      <TableCell>{payment.transactionId ?? ''}</TableCell>
      <TableCell>{payment.orderName ?? ''}</TableCell>
      <TableCell>{payment.fullNameClient ?? ''}</TableCell>
      <TableCell>{payment.emailClient ?? ''}</TableCell>
      <TableCell>
        {payment.payDate ? new Date(payment.payDate).toLocaleDateString() : ''}
      </TableCell>
      <TableCell>{payment.price ?? ''}</TableCell>
      <TableCell>{payment.paymentMethod ?? ''}</TableCell>
      <TableCell>{payment.documentNumber ?? ''}</TableCell>
      <TableCell>{payment.paymentNumber ?? ''}</TableCell>
      <TableCell>
        {PaymentStatus[payment.paymentStatus as keyof typeof PaymentStatus] ??
          payment.paymentStatus ??
          ''}
      </TableCell>
      <TableCell></TableCell>
    </>
  );
}

export default PaymentRow;
