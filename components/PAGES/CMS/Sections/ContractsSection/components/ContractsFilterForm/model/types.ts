import { PerformerI } from '../../../../UsersSection/components/PerformersTable/model/types';

export interface FilterContractParams {
  contractKind?: string;
  country?: string;
  fullName?: string;
  numberContract?: string;
  region?: string;
  page: number;
  size: number;
}

export interface ServerPerformersResponse {
  performer: PerformerI[];
  size: number;
}
