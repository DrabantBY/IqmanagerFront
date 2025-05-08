export interface CreateSurveyAnswer {
  answerText: string;
  image?: string | File;
}

export interface EditSurveyRequest extends CreateSurveyRequest {
  id: number;
  questionsToDelete?: number[];
}

export interface CreateSurveyQuestion {
  id?: number;
  questionText: string;
  questionType: number;
  isRequired: boolean;
  answers: CreateSurveyAnswer[];
}

export interface CreateSurveyRequest {
  eventType: string;
  image?: string | File;
  questions: CreateSurveyQuestion[];
}

export interface SurveyAnswer {
  id: number;
  answerText: string;
  image: string | null;
}

export interface SurveyQuestion {
  id: number;
  questionText: string;
  questionType: 1 | 2;
  isRequired: boolean;
  answers: SurveyAnswer[];
}

export interface Survey {
  id: number;
  eventType: string;
  image: string | null;
  questions: SurveyQuestion[];
}
