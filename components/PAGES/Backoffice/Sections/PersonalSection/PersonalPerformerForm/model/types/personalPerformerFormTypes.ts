import {
  INNData,
  PassportData,
  PersonalData,
} from '../../../../../../../Modal/PerformerData/model/types/ContractFormSchema';

export interface BankData {
  bankAddress: string;
  bankName: string;
  bik: string;
  correspondentAccount: string;
  settlementAccount: string;
  fullNameOfCardOwner: string;
  // cardNumber: number;
}

export interface PersonalPerformerData {
  personalData?: PersonalData;
  passportData?: PassportData;
  inn?: INNData;
  BankData?: BankData;
}

export interface PerformerData {
  address: string;
  bankAddress: string;
  bankName: string;
  bik: string;
  cardNumber: number;
  correspondentAccount: string;
  country: string;
  mail: string;
  fullName: string;
  fullNameOfCardOwner: string;
  inn: string;
  lastName: string;
  name: string;
  number: string;
  patronymic: string;
  phone: string;
  region: string;
  registrationAddress: string;
  series: string;
  settlementAccount: string;
  unitCode: string;
  whenIssued: string;
  whoIssued: string;
}
