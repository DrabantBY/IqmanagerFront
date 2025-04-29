export interface IContractAll {
  id: number;
  fullName: string;
  phone: string;
  numberContract: number | string;
  contractKind: string;
  type: string;
  countryRegion: string;
}

export interface getAllContractsParamsI {
  page: number;
  size: number;
}

export type AllContracts = IContractAll[];

export interface UploadPDFRequest {
  document: FormData;
  id: number;
}

export interface ServerContractsResponse {
  contracts: AllContracts;
  size: number;
}

export interface RejectContractRequest {
  id: number;
  message: string;
}

export interface IContract {
  actingOnTheBasics: string | null; // done
  activities: string;
  address: string | null; // done
  bank: string | null; // done
  bik: string | null; // done
  contractKind: string; // done
  correspondentAccount: string | null; // done
  country: string; // done
  dateConclusion: string; // done
  fullName: string; // done
  fullNameOrg: string | null; // done
  id: number; // done
  inn: string; // done
  ipName: string | null; // done
  kpp: string | null; // done
  lastName: string;
  legalStatus:
    | 'NATURAL_PERSON'
    | 'LEGAL_ENTITY'
    | 'SELF_EMPLOYED'
    | 'INDIVIDUAL_ENTREPRENEUR'; // done
  mail: string; // done
  name: string;
  number: string; // done
  numberContract: number; // done
  ogrn: string | null; // done
  organisationAddress: string | null; // done
  passportMain: string; // done
  passportRegistration: string; // done
  passportWithPerson: string; // done
  path: string;
  patronymic: string;
  phone: string; // done
  phoneOrg: string | null; // done
  region: string; // done
  registrationAddress: string; // done
  series: string; // done
  settlementAccount: string | null; // done
  signature: string; // done
  type: string; // done
  unitCode: string; // done
  whenIssued: string; // done
  whoIssued: string; // done
}

export enum LegalStatusEnum {
  NATURAL_PERSON = 'Физическое лицо',
  LEGAL_ENTITY = 'Юридическое лицо',
  SELF_EMPLOYED = 'Самозанятый',
  INDIVIDUAL_ENTREPRENEUR = 'Индивидуальный предприниматель',
}
