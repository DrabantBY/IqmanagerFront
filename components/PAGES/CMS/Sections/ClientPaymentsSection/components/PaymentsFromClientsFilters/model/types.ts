export interface FilterPaymentsFromClientsParams {
  documentNumber?: string;
  emailClient?: string;
  fullNameClient?: string;
  orderId?: number;
  orderName?: string;
  payDate?: string;
  paymentMethod?: string;
  paymentNumber?: string;
  paymentStatus?: string;
  price?: number;
  page: number;
  size: number;
}
