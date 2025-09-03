import React from 'react';
import { FormikValues } from 'formik';

import {
  useCreateSurveyMutation,
  useGetSurveysListQuery,
  useUploadAnswerImageMutation,
  useUploadSurveyImageMutation,
} from '../../api/serveyApi';

import SurveyForm from '../SurveyForm/SurveyForm';
import { useShowAlert } from '@common/hooks';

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
  const showAlert = useShowAlert();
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
              (resAnswer) => resAnswer.answerText === answer.answerText,
            )?.id;

            if (updatedAnswerId) {
              uploadPromises.push(
                uploadAnswerImage({
                  id: updatedAnswerId,
                  image: answer.image[0],
                }),
              );
            }
          }
        });
      });

      await Promise.all(uploadPromises);
      await refetch();
      handleDialogClose();

      showAlert({
        message: 'Опрос успешно добавлен',
        type: 'SUCCESS',
        delay: 8000,
      });
    } catch (err) {
      console.error(err);
      showAlert({
        message: 'Ошибка при создании опроса',
        type: 'ERROR',
        delay: 8000,
      });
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
