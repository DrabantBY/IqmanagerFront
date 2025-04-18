export interface PaymentPerformerI {
  orderId: number; 
  orderName: string;
  dateOrder: Date;
  fullNamePerformer: string;
  price: number;
  isRated: boolean;
  status: string;
  transactionId: string;
  paidToPerf: boolean;
  payToPerfPDF: null | string;
}

export interface getAllPerformerPaymentsParamsI {
  page: number;
  size: number;
}

export interface ServerPerformerPaymentsResponse {
  payments: PaymentPerformerI[];
  size: number;
}

export interface ClientData {
  numberContract: string;
  cardHolderFio: string;
  bank: string;
  settlementAccount: string;
  correspondentAccount: string;
  bik: string;
  bankAddress: string;
  cardNumber: string;
  name: string;
  lastName: string;
  patronymic: string;
  phone: string;
  web: string;
  phoneOrg: string;
  country: string;
  region: string;
  inn: string;
  organisationAddress: string;
  fullName: string;
  series: string;
  number: string;
  whoIssued: string;
  whenIssued: string;
  unitCode: string;
  legalStatus: string;
}
