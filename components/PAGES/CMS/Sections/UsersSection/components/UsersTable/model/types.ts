export interface UserI {
  id: number;
  name: string;
  lastName: string | null;
  email: string | null;
  phone: string;
  agent: boolean;
  web: string | null;
  country: string | null;
  region: string | null;
  role: 'Заказчик';
  city: string | null;
  blocked: boolean;
}

export type AllUsers = UserI[];

export interface ServerUsersResponse {
  users: AllUsers;
  size: number;
}

export interface getAllUsersParamsI {
  page: number;
  size: number;
}
