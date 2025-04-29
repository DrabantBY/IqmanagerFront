import { LegalStatusEnum } from './performerDataTypes';

export interface SignedContract {
  activities: string;
  dateConclusion: string;
  id: string;
  path: string;
  type: string;
}

export type ContractFormStep =
  | 'PersonalData'
  // | 'FavorFormat'
  | 'LegalStatus'
  | 'OrganizationData'
  | 'HeadPassportData'
  | 'MainPassportPhoto'
  | 'RegistrationPassportPhoto'
  | 'PerformerWithPassportPhoto';

export type FavorFormat = string;

export interface PassportData {
  fullName: string;
  series: string;
  number: string;
  whenIssued: string;
  registrationAddress: string;
  whoIssued: string;
  unitCode: `${number}-${number}`;
}

export interface INNData {
  inn: `${number}`;
  address: string;
}

export interface PersonalData {
  name: string;
  lastName?: string;
  patronymic?: string;
  phone?: string;
  mail?: string;
  country?: string;
  region?: string;
  //city?: string;
}

export interface OrganizationData {
  fullOrganizationName: string;
  ogrn: `${number}`;
  organisationAddress: string;
  // inn: `${number}`;
  kpp: `${number}`;
  // address: string;
  phoneOrg: string;
  // mail: string;
  bank: string;
  correspondentAccount: `${number}`;
  settlementAccount: `${number}`;
  bik: `${number}`;
  // registrationAddress: string;
}

export interface IPData {
  ipName: string;
  // activities: string;
  bank: string;
  bik: `${number}`;
  correspondentAccount: `${number}`;
  settlementAccount: `${number}`;
  ogrn: `${number}`;
}

export interface ContractFormSchema {
  currentStep: number;
  allSteps: [
    'PersonalData',
    // 'FavorFormat',
    'LegalStatus',
    'OrganizationData',
    'HeadPassportData',
    'MainPassportPhoto',
    'RegistrationPassportPhoto',
    'PerformerWithPassportPhoto',
    'Signature',
  ];
  formData: {
    personalData?: PersonalData;
    activities?: FavorFormat;
    legalStatus?: LegalStatusEnum;
    inn?: INNData;
    organizationData?: OrganizationData;
    headPassportData?: PassportData;
    MainPassportPhoto?: File;
    RegistrationPassportPhoto?: File;
    PerformerWithPassportPhoto?: File;
    signature?: File;
  };
  errors: string[];
}

export interface PersonFormData {
  personalData?: PersonalData;
  // favorFormat?: FavorFormat;
  legalStatus?: LegalStatusEnum;
  passportData?: PassportData;
  inn?: INNData;
  MainPassportPhoto?: File;
  RegistrationPassportPhoto?: File;
  PerformerWithPassportPhoto?: File;
  signature?: File;
}

export interface IPFormData {
  personalData?: PersonalData;
  // favorFormat?: FavorFormat;
  legalStatus?: LegalStatusEnum;
  inn?: INNData;
  passportData?: PassportData;
  IPData?: IPData;
  MainPassportPhoto?: File;
  RegistrationPassportPhoto?: File;
  PerformerWithPassportPhoto?: File;
  signature?: File;
}

export interface OrganizationFormData {
  personalData?: PersonalData;
  // favorFormat?: FavorFormat;
  legalStatus?: LegalStatusEnum;
  inn?: INNData;
  headPassportData?: PassportData;
  organizationData?: OrganizationData;
  MainPassportPhoto?: File;
  RegistrationPassportPhoto?: File;
  PerformerWithPassportPhoto?: File;
  signature?: File;
}
export interface SelfemployedFormData {
  personalData?: PersonalData;
  // favorFormat?: FavorFormat;
  legalStatus?: LegalStatusEnum;
  inn?: INNData;
  passportData?: PassportData;
  MainPassportPhoto?: File;
  RegistrationPassportPhoto?: File;
  PerformerWithPassportPhoto?: File;
  signature?: File;
}

export interface PerformerTranportAnnexFormData {
  transportType: string;
  registerSign: string;
  brandAndModel: string;
  yearOfManufactureCar: `${number}`;
  engineNumber: string;
  price: number;
  issuedBy: string;
}
