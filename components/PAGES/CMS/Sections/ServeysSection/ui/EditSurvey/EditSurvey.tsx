import {
  useDeleteAnswerImageMutation,
  useDeleteSurveyImageMutation,
  useGetSurveyByIdQuery,
  useUpdateSurveyMutation,
  useUploadAnswerImageMutation,
  useUploadSurveyImageMutation,
} from '../../api/serveyApi';
import { Dialog, DialogTitle, DialogContent, IconButton } from '@mui/material';
import { EditSurveyRequest } from '../../model/types';
import { CloseIcon } from 'components/UI/Icons';
import SurveyForm from '../SurveyForm/SurveyForm';
import { ErorrComponent } from 'components/UI/ErrorComponent/ErorrComponent';
import { FC, useMemo, useState } from 'react';
import { LoaderSmall } from 'components/UI/Loaders/LoaderSmall';
import { addNotification } from 'store/Notifications/notificationsSlice';
import { useAppDispatch } from 'store/store';

interface EditSurveyModalProps {
  open: boolean;
  onClose: () => void;
  surveyId: number;
}

const EditSurveyModal: FC<EditSurveyModalProps> = ({
  open,
  onClose,
  surveyId,
}) => {
  const {
    data: survey,
    isLoading,
    error,
    refetch,
  } = useGetSurveyByIdQuery(surveyId, { skip: !open });
  const [updateSurvey] = useUpdateSurveyMutation();
  const dispatch = useAppDispatch();
  const [uploadSurveyImage] = useUploadSurveyImageMutation();
  const [uploadAnswerImage] = useUploadAnswerImageMutation();
  const [deleteAnswerImage] = useDeleteAnswerImageMutation();
  const [deleteMainImage] = useDeleteSurveyImageMutation();
  const [deletedAnswerImages, setDeletedAnswerImages] = useState<number[]>([]);
  const [deletedMainImage, setDeletedMainImage] = useState(false);

  const initialValues = useMemo<EditSurveyRequest | undefined>(() => {
    if (!survey) return undefined;

    return {
      id: survey.id,
      eventType: survey.eventType,
      image: survey.image ?? '',
      questions: survey.questions.map((q) => ({
        id: q.id,
        questionText: q.questionText,
        questionType: q.questionType,
        isRequired: q.isRequired ?? false,
        answers: q.answers.map((a) => ({
          answerText: a.answerText,
          image: a.image ?? '',
        })),
      })),
      questionsToDelete: [],
    };
  }, [survey]);

  const handleSubmit = async (values: EditSurveyRequest) => {
    try {
      const promises: Promise<any>[] = [];

      const dto: EditSurveyRequest = {
        ...values,
        image: typeof values.image === 'string' ? values.image : undefined,
        questions: values.questions.map((q) => ({
          id: q.id,
          questionText: q.questionText,
          questionType: q.questionType,
          isRequired: q.isRequired,
          answers: q.answers.map((a) => ({
            answerText: a.answerText,
            image: typeof a.image === 'string' ? a.image : undefined,
          })),
        })),
        questionsToDelete: values.questionsToDelete ?? [],
      };
      

      const res = await updateSurvey({ id: values.id, dto }).unwrap();

      if (Array.isArray(values.image)) {
        promises.push(
          uploadSurveyImage({ id: values.id, image: values.image[0] }),
        );
      }

      values.questions.forEach((question, qIndex) => {
        question.answers.forEach((answer) => {
          if (Array.isArray(answer.image)) {
            const updatedAnswerId = res.questions?.[qIndex]?.answers?.find(
              (resAnswer) => resAnswer.answerText === answer.answerText
            )?.id;
      
            if (updatedAnswerId) {
              promises.push(
                uploadAnswerImage({
                  id: updatedAnswerId,
                  image: answer.image[0],
                }),
              );
            }
          }
        });
      });
      

      if (deletedAnswerImages.length > 0) {
        deletedAnswerImages.forEach((imageId) => {
          promises.push(deleteAnswerImage({ id: imageId }));
        });
      }

      if (deletedMainImage && res.image) {
        promises.push(deleteMainImage({ id: values.id }));
      }

      await Promise.all(promises);
      refetch();
      dispatch(
        addNotification({
          message: 'Опрос успешно обновлён',
          styles: 'SUCCESS',
        }),
      );
      onClose();
    } catch (e: any) {
      console.error('Ошибка при обновлении опроса', e);
      dispatch(
        addNotification({
          message: 'Возникла ошибка при обновлении опроса',
          styles: 'ERROR',
        }),
      );
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>
        Редактировать опрос
        <IconButton
          onClick={onClose}
          sx={{ position: 'absolute', right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        {isLoading && <LoaderSmall />}
        {error && <ErorrComponent>Не удалось загрузить опрос</ErorrComponent>}
        {initialValues && (
          <SurveyForm
            initialValues={initialValues}
            onSubmit={handleSubmit}
            deletedMainImage={deletedMainImage}
            deletedAnswerImages={deletedAnswerImages}
            onToggleMainImage={(isDeleted) => setDeletedMainImage(!isDeleted)}
            onToggleAnswerImage={(answerId, isDeleted) => {
              setDeletedAnswerImages((prev) =>
                isDeleted
                  ? prev.filter((id) => id !== answerId)
                  : [...prev, answerId],
              );
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default EditSurveyModal;
