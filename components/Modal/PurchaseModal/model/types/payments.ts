export interface OrderData {
  amount: Amount;
  description: string;
  idempotenceKey: string;
  orderId: number;
}
export interface RefundData {
  amount: Amount;
  idempotenceKey: string;
  transactionId: number;
  paymentStatus: PaymentCallBackStatus;
}

export interface PaymentResultData {
  id: string;
  status: PaymentCallBackStatus;
  amount: Amount;
  description: string;
  recipient: Recipient;
  created_at: string;
  confirmation: Confirmation;
  test: boolean;
  paid: boolean;
  refundable: boolean;
  metadata: Metadata;
}
export interface RefundResultData {
  id: string;
  status: PaymentCallBackStatus;
  amount: Amount;
  created_at: string;
  payment_id: string;
  cancellation_details?: {
    party: string;
    reason: string;
  };
}

export interface PaymentNotification {
  currency?: string;
  description?: string;
  orderElementId?: string;
  paidInterest?: number;
  payDate?: string;
  paymentMethod?: string;
  paymentStatus?: PaymentCallBackStatus;
  price?: number;
  isTest?: boolean;
  transactionId?: string;
  refundedAmount?: number;
}
export interface PaymentNotificationResponse extends PaymentNotification {
  id?: number;
  createdAt?: string;
  test?: boolean;
}

export interface Amount {
  value: number;
  currency: string;
}
export interface Recipient {
  account_id: string;
  gateway_id: string;
}

export interface Confirmation {
  type: string;
  confirmation_url: string;
}

export interface Metadata {
  order_id: number;
}

export type PaymentCallBackStatus =
  | 'pending'
  | 'succeeded'
  | 'canceled'
  | 'waiting_for_capture';

export interface PaymentCallbackData {
  type: string;
  event: string;
  object: {
    id: string;
    status: PaymentCallBackStatus;
    amount: { value: string; currency: string };
    income_amount: { value: string; currency: string };
    description: string;
    recipient: { account_id: string; gateway_id: string };
    payment_method: {
      type: string;
      id: string;
      saved: boolean;
      title: string;
    };
    captured_at: string;
    created_at: string;
    test: boolean;
    refunded_amount: { value: string; currency: string };
    paid: boolean;
    refundable: true;
    metadata: { order_id: string };
    authorization_details: {
      rrn: string;
      auth_code: string;
    };
  };
}

export interface PaymentCallbackNotification {
  id: string;
  status: PaymentCallBackStatus;
  amount: { value: string; currency: string };
  income_amount?: { value: string; currency: string };
  description: string;
  recipient: { account_id: string; gateway_id: string };
  payment_method: {
    type: string;
    id: string;
    saved: boolean;
    title: string;
    card: {
      first6: string;
      last4: string;
      expiry_month: string;
      expiry_year: string;
      card_type: string;
      card_product: {
        code: string;
        name: string;
      };
      issuer_country: string;
      issuer_name: string;
    };
  };
  expires_at?: string;
  created_at: string;
  captured_at?: string;
  test: boolean;
  refunded_amount?: { value: string; currency: string };
  paid: boolean;
  refundable: true;
  metadata: Metadata;
  authorization_details?: {
    rrn: string;
    auth_code: string;
  };
}
