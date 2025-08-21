import TableCell from '@mui/material/TableCell';
import React from 'react';
import { OrderI, OrderStatusEnum } from '../../model/types';

interface Props {
  order: OrderI;
}

function OrderRow({ order }: Props) {
  return (
    <>
      <TableCell>{order.id ?? ''}</TableCell>
      <TableCell>{order.eventTitle ?? ''}</TableCell>
      <TableCell>{order.client ?? ''}</TableCell>
      <TableCell>{order.email ?? ''}</TableCell>
      <TableCell>{order.phone ?? ''}</TableCell>
      <TableCell>{order.orderPrice ?? ''}</TableCell>
      <TableCell>
        {order.dateOrder ? new Date(order.dateOrder).toLocaleDateString() : ''}
      </TableCell>
      <TableCell>
        {OrderStatusEnum[order.statusOrder] ?? order.statusOrder ?? ''}
      </TableCell>
      <TableCell>{order.performerPhone ?? ''}</TableCell>
    </>
  );
}

export default OrderRow;
