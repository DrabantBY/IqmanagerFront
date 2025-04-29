import React from 'react';
import { FormikValues } from 'formik';
import { useAppDispatch } from '../../../../../../../store/store';
import { useCreateSurveyMutation, useGetSurveysListQuery } from '../../api/serveyApi';
import { addNotification } from '../../../../../../../store/Notifications/notificationsSlice';
import SurveyForm from '../SurveyForm/SurveyForm';

const initialFormState = {
  eventType: '',
  image: '',
  questions: [],
};

const CreateSurvey = ({ handleDialogClose }: { handleDialogClose: () => void }) => {
  const dispatch = useAppDispatch();
  const [createSurvey] = useCreateSurveyMutation();
  const { refetch } = useGetSurveysListQuery();

  const handleSubmitForm = async (values: FormikValues) => {
    try {
      const surveyPayload = {
        eventType: values.eventType,
        image: values.image,
        questions: values.questions.map((q: any) => ({
          questionText: q.questionText,
          questionType: Number(q.questionType),
          required: Boolean(q.required),
          answers: q.answers.map((a: any) => ({
            answerText: a.answerText,
            image: a.image,
          })),
        })),
      };

      await createSurvey(surveyPayload).unwrap();
      refetch();
      handleDialogClose(); // только вызываем переданный пропс
      dispatch(
        addNotification({
          message: 'Опрос успешно добавлен',
          styles: 'SUCCESS',
        }),
      );
    } catch (err) {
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
      <SurveyForm initialValues={initialFormState} onSubmit={handleSubmitForm} />
    </article>
  );
};

export default CreateSurvey;
