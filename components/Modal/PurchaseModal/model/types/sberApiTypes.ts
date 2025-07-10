export interface DeclineOrderRequest {
  userName: string;
  password: string;
  orderId: string;
};

export interface RegisterOrderRequest {
  orderNumber: string;
  amount: number;
  returnUrl: string;
  features: string;
};

export interface UpdatePaymentOrderRequest {
  orderId: string;
};

export interface RegisterOrderResponse {
  errorCode: number;
  errorMessage: string;
  orderId: string;
  formUrl: string;
  sbolDeepLink: string;
}