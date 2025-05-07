'use client';

import { FC, useState } from 'react';
import { Field } from 'formik';
import { Survey } from '../CMS/Sections/ServeysSection/model/types';
import { useAppDispatch } from '../../../store/store';
import { CLIENT_SERVER_BASE } from '../../../consts/url';
import { addNotification } from '../../../store/Notifications/notificationsSlice';
import { Input } from '../../UI/Input/Input';
import Button from '../../UI/Buttons/Button';
import ErrorMessages from './ErrorMessage';
import CustomFormikTextArea from 'components/Modal/Formik/Fields/CustomFormikTextArea';

interface SurveyFormProps {
  survey: Survey;
}

const SurveyForm: FC<SurveyFormProps> = ({ survey }) => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [customerComment, setCustomerComment] = useState('');
  const [customAnswers, setCustomAnswers] = useState<Record<number, string>>({});
  const [phone, setPhone] = useState('');
  const [answers, setAnswers] = useState<Record<number, number[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  console.log('survey', survey);

  const handleAnswerChange = (
    questionId: number,
    answerId: number,
    isSingle: boolean,
  ) => {
    setAnswers((prev) => {
      if (isSingle) {
        return { ...prev, [questionId]: [answerId] };
      }

      const existing = prev[questionId] ?? [];
      if (existing.includes(answerId)) {
        return {
          ...prev,
          [questionId]: existing.filter((id) => id !== answerId),
        };
      } else {
        return { ...prev, [questionId]: [...existing, answerId] };
      }
    });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    const phoneRegex = /^\+?[0-9\s\-()]{7,20}$/;

    if (!name.trim()) {
      newErrors.name = 'Заполните имя';
    }
    if (!phone.trim()) {
      newErrors.phone = 'Заполните телефон';
    } else if (!phoneRegex.test(phone)) {
      newErrors.phone = 'Введите корректный номер телефона';
    }

    survey.questions.forEach((question) => {
      if (
        question.isRequired &&
        (!answers[question.id] || answers[question.id].length === 0)
      ) {
        newErrors[`question-${question.id}`] =
          `Выберите ответ на вопрос: "${question.questionText}"`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const payload = {
        name,
        phone,
        comment: customerComment,
        surveyId: survey.id,
        answers: Object.entries(answers).map(
          ([questionId, selectedAnswerIds]) => {
            const qId = Number(questionId);
            return {
              questionId: qId,
              selectedAnswerIds,
              customAnswerText: customAnswers[qId] || '',
            };
          },
        ),
      };
      

      const res = await fetch(`${CLIENT_SERVER_BASE}/api/survey/pass`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Ошибка при отправке опроса');

      dispatch(
        addNotification({
          message: 'Опрос успешно отправлен!',
          styles: 'SUCCESS',
        }),
      );
      setName('');
      setPhone('');
      setAnswers({});
      setErrors({});
      setCustomerComment('');
      setCustomAnswers({});
    } catch (error) {
      console.error(error);
      dispatch(
        addNotification({
          message: 'Не удалось отправить опрос',
          styles: 'ERROR',
        }),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="animate-fadein p-6 flex flex-col w-full max-w-[600px] mx-auto bg-white rounded-iqXS gap-6"
    >
      {survey.image && (
        <img
          className="w-full my-3"
          src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${survey.image}`}
        />
      )}
      <Input
        label="Ваше имя"
        name="name"
        placeholder="Иван Иванов"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Input
        label="Телефон"
        name="phone"
        placeholder="+7-999-999-99-99"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <div className="flex flex-col gap-8 mt-6">
        {survey.questions.map((question) => (
          <div key={question.id}>
            <h3 className="boldText mb-2">
              {question.questionText}
              {question.isRequired && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </h3>
            <div className="flex flex-col gap-2">
              {question.answers.map((answer) => (
                <>
                  <label
                    key={answer.id}
                    className="flex items-center gap-3 flex-wrap cursor-pointer"
                  >
                    <Input
                      type={question.questionType === 1 ? 'radio' : 'checkbox'}
                      name={`question-${question.id}`}
                      value={answer.id}
                      checked={answers[question.id]?.includes(answer.id) || false}
                      onChange={() =>
                        handleAnswerChange(
                          question.id,
                          answer.id,
                          question.questionType === 1,
                        )
                      }
                      inputClassname="cursor-pointer h-5 w-5"
                      formFieldClassname="flex items-center"
                    />

                    {answer.image && (
                      <img
                        src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${answer.image}`}
                        alt={answer.answerText}
                        className="w-12 h-12 object-cover rounded"
                      />
                    )}

                    <span className="text">{answer.answerText}</span>

                    {answer.answerText === 'Другое' && (
                      <textarea
                        value={customAnswers[question.id] || ''}
                        onChange={(e) =>
                          setCustomAnswers((prev) => ({
                            ...prev,
                            [question.id]: e.target.value,
                          }))
                        }
                        disabled={!answers[question.id]?.includes(answer.id)}
                        placeholder="Введите ваш вариант"
                        className="border rounded-md p-2 resize-y w-full max-w-[300px] disabled:opacity-50 disabled:cursor-not-allowed"
                      />
                    )}

                  </label>

                </>
              ))}
            </div>
          </div>
        ))}
      </div>

      <label className="flex flex-col gap-2 mt-5">
        <span className="boldText">Kомментарий</span>
        <textarea
          value={customerComment}
          onChange={e => setCustomerComment(e.target.value)}
          rows={4}
          maxLength={1000}
          className="border rounded-md p-2 resize-y"
          placeholder="Напишите свои пожелания"
        />
      </label>

      {Object.keys(errors).length > 0 && <ErrorMessages errors={errors} />}

      <Button
        isLoading={isSubmitting}
        type="submit"
        style="FANCY"
        title="Отправить"
        className="self-center"
        disabled={isSubmitting}
      />
    </form>
  );
};

export default SurveyForm;
