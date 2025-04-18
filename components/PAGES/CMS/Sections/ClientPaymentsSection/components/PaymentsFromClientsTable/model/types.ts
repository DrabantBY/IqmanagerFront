export interface PaymentClientI {
  orderId: number; 
  orderName: string;
  fullNameClient: string;
  emailClient: string;
  payDate: Date;
  price: number;
  paymentMethod: string;
  paymentNumber: string;
  documentNumber: string;
  paymentStatus: string;
  transactionId: string;
}

export interface getAllPaymentsFromClientsParamsI {
  page: number;
  size: number;
}

export interface ServerPaymentsFromClientsResponse {
  payments: PaymentClientI[];
  size: number;
}
