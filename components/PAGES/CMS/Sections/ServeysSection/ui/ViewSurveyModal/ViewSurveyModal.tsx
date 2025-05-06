import { FC } from 'react';
import { Dialog, DialogTitle, DialogContent, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SurveyForm from '../SurveyForm/SurveyForm';
import { CreateSurveyRequest } from '../../model/types';
import { useGetSurveyByIdQuery } from '../../api/serveyApi';
import { LoaderMain } from '../../../../../../UI/Loaders/LoaderMain';
import { ErorrComponent } from '../../../../../../UI/ErrorComponent/ErorrComponent';

interface ViewSurveyModalProps {
  open: boolean;
  onClose: () => void;
  surveyId: number;
}

const ViewSurveyModal: FC<ViewSurveyModalProps> = ({
  open,
  onClose,
  surveyId,
}) => {
  const {
    data: survey,
    isLoading,
    error,
  } = useGetSurveyByIdQuery(surveyId, {
    skip: !open,
  });

  const initialValues: CreateSurveyRequest | null = survey
    ? {
        eventType: survey.eventType,
        image: survey.image ?? '',
        questions: survey.questions.map((q) => ({
          questionText: q.questionText,
          questionType: q.questionType,
          required: q.isRequired,
          answers: q.answers.map((a) => ({
            answerText: a.answerText,
            image: a.image ?? '',
          })),
        })),
      }
    : null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>
        Просмотр опроса
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        {isLoading && <LoaderMain />}
        {error && <ErorrComponent>Не удалось загрузить опрос</ErorrComponent>}
        {initialValues && <SurveyForm initialValues={initialValues} readOnly />}
      </DialogContent>
    </Dialog>
  );
};

export default ViewSurveyModal;
