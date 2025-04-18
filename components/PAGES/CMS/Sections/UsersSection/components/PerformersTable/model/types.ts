export interface PerformerI {
  id: number;
  name: string;
  lastName: string | null;
  phone: string;
  web: string | null;
  code: string | null;
  role: 'Исполнитель';
  contract: boolean;
  blocked: boolean;
}

export type AllPerformers = PerformerI[];

export interface ServerPerformersResponse {
  performer: AllPerformers;
  size: number;
}

export interface getAllPerformersParamsI {
  page: number;
  size: number;
}
