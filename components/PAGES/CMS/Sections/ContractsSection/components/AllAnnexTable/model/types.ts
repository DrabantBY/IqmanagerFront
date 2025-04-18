import { TemplateEnum } from "../../../../../Shared/types";

export interface AnnexI {
  fullNamePerformer: string; 
  performerPhone: string;
  contractNumber: string;
  type: TemplateEnum;
  path: string;
}

export interface getAllAnnexesParamsI {
  page: number;
  size: number;
}

export interface ServerAnnexResponse {
  contractAnnexes: AnnexI[];
  size: number;
}
