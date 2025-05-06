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
          required: Boolean(q.required),
          answers: q.answers.map((a: any) => ({
            answerText: a.answerText,
          })),
        })),
      };

      const createdSurvey = await createSurvey(surveyPayload).unwrap();

      const uploadPromises: Promise<any>[] = [];

      if (values.image instanceof File) {
        uploadPromises.push(
          uploadSurveyImage({ id: createdSurvey.id, image: values.image }),
        );
      }

      values.questions.forEach((question: any, qIndex: number) => {
        question.answers.forEach((answer: any, aIndex: number) => {
          if (answer.image instanceof File) {
            const createdAnswer =
              createdSurvey.questions[qIndex]?.answers[aIndex];
            if (createdAnswer) {
              uploadPromises.push(
                uploadAnswerImage({
                  id: createdAnswer.id,
                  image: answer.image,
                }),
              );
            }
          }
        });
      });

      await Promise.all(uploadPromises);

      refetch();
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
