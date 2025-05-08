import React from 'react';
import { FormikValues } from 'formik';
import { useAppDispatch } from '../../../../../../../store/store';
import {
  useCreateSurveyMutation,
  useGetSurveysListQuery,
  useUploadAnswerImageMutation,
  useUploadSurveyImageMutation,
} from '../../api/serveyApi';
import { addNotification } from '../../../../../../../store/Notifications/notificationsSlice';
import SurveyForm from '../SurveyForm/SurveyForm';

const initialFormState = {
  eventType: '',
  image: '',
  questions: [],
};

const CreateSurvey = ({
  handleDialogClose,
}: {
  handleDialogClose: () => void;
}) => {
  const dispatch = useAppDispatch();
  const [createSurvey] = useCreateSurveyMutation();
  const { refetch } = useGetSurveysListQuery();
  const [uploadSurveyImage] = useUploadSurveyImageMutation();
  const [uploadAnswerImage] = useUploadAnswerImageMutation();

  const handleSubmitForm = async (values: FormikValues) => {
    try {
      const surveyPayload = {
        eventType: values.eventType,
        questions: values.questions.map((q: any) => ({
          questionText: q.questionText,
          questionType: Number(q.questionType),
          isRequired: Boolean(q.isRequired),
          answers: q.answers.map((a: any) => ({
            answerText: a.answerText,
          })),
        })),
      };
  
      const res = await createSurvey(surveyPayload).unwrap();
  
      const uploadPromises: Promise<any>[] = [];

      if (Array.isArray(values.image)) {
        uploadPromises.push(
          uploadSurveyImage({ id: res.id, image: values.image[0] }),
        );
      }
  
      values.questions.forEach((question, qIndex) => {
        question.answers.forEach((answer, aIndex) => {
          if (Array.isArray(answer.image) && answer.image[0]) {
            const updatedAnswerId = res.questions?.[qIndex]?.answers?.find(
              (resAnswer) => resAnswer.answerText === answer.answerText
            )?.id;
          
            if (updatedAnswerId) {
              uploadPromises.push(
                uploadAnswerImage({
                  id: updatedAnswerId,
                  image: answer.image[0],
                })
              );
            }
          }
          
        });
      });

      await Promise.all(uploadPromises);
      await refetch();
      handleDialogClose();
  
      dispatch(
        addNotification({
          message: 'Опрос успешно добавлен',
          styles: 'SUCCESS',
        }),
      );
    } catch (err) {
      console.error(err);
      dispatch(
        addNotification({
          message: 'Ошибка при создании опроса',
          styles: 'ERROR',
        }),
      );
    }
  };
  

  return (
    <article className="bg-white rounded-sm p-5">
      <SurveyForm
        initialValues={initialFormState}
        onSubmit={handleSubmitForm}
      />
    </article>
  );
};

export default CreateSurvey;
