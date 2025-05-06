import React, { useState } from 'react';
import { Formik, Form, FieldArray, FormikValues } from 'formik';
import * as Yup from 'yup';
import {
  Box,
  Button,
  Grid,
  Typography,
  IconButton,
  Tooltip,
  Divider,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import { CreateSurveyRequest, EditSurveyRequest } from '../../model/types';
import FormicTextField from '../../../../Shared/Formic/FormicTextField';
import FormikSelectField from '../../../../Shared/Formic/FormikSelectField';
import FormikCheckBoxField from '../../../../Shared/Formic/FormikCheckboxField';
import FormicInputImage from 'components/PAGES/CMS/Shared/Formic/FormicInputImage';
import { useDeleteAnswerImageMutation } from '../../api/serveyApi';
import { ADMIN_SERVER_BASE } from 'consts/url';
import RestoreIcon from '@mui/icons-material/Restore';
// import FormicInputImage from '../../../../Shared/Formic/FormicInputImage';

const SurveySchema = Yup.object().shape({
  eventType: Yup.string().required('Название опроса обязательно'),
  image: Yup.mixed(),
  questions: Yup.array()
    .of(
      Yup.object().shape({
        questionText: Yup.string().required('Текст вопроса обязателен'),
        questionType: Yup.number()
          .oneOf([1, 2])
          .required('Тип вопроса обязателен'),
        required: Yup.boolean().required('Обязательность вопроса обязательна'),
        answers: Yup.array()
          .of(
            Yup.object().shape({
              answerText: Yup.string().required('Текст ответа обязателен'),
              image: Yup.mixed().nullable(),
            }),
          )
          .min(1, 'Должен быть хотя бы один вариант ответа'),
      }),
    )
    .min(1, 'Добавьте хотя бы один вопрос'),
});

interface SurveyFormProps {
  initialValues: CreateSurveyRequest | EditSurveyRequest;
  onSubmit?: (values: CreateSurveyRequest | EditSurveyRequest) => void;
  readOnly?: boolean;
  deletedAnswerImages?: number[];
  onToggleAnswerImage?: (answerId: number, isDeleted: boolean) => void;
  deletedMainImage?: boolean;
  onToggleMainImage?: (isDeleted: boolean) => void;
}

const SurveyForm: React.FC<SurveyFormProps> = ({
  initialValues,
  onSubmit,
  readOnly,
  deletedAnswerImages,
  onToggleAnswerImage,
  deletedMainImage,
  onToggleMainImage,
}) => {
  const questionTypeOptions = [
    { value: 1, label: 'Один вариант ответа' },
    { value: 2, label: 'Несколько вариантов ответа' },
  ];

  const noop = () => {
    console.warn('Submit function was not provided to SurveyForm');
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={SurveySchema}
      onSubmit={onSubmit || noop}
    >
      {({ values, handleSubmit, setFieldValue }) => (
        <Form onSubmit={handleSubmit} className="flex flex-col gap-6 mt-5">
          <Grid container spacing={2}>
            <Grid size={4}>
              <FormicTextField
                name="eventType"
                label="Название опроса"
                disabled={readOnly}
              />
            </Grid>

            <Grid size={4}>
              <FormicInputImage
                name="image"
                label="Выбрать изображение"
                description="Выберите одно изображение (не более 10Mb)"
                multiple={false}
              />
            </Grid>

            <Grid size={4}>
              {typeof values.image === 'string' && values.image.length > 0 && (
                <Box
                  position="relative"
                  mt={2}
                  justifyContent="center"
                  justifySelf="center"
                >
                  <img
                    src={`${ADMIN_SERVER_BASE}/api/downloadImage?key=${values.image}`}
                    alt="survey-main"
                    className="rounded-md"
                    style={{
                      width: '100px',
                      height: 'auto',
                      filter: deletedMainImage ? 'grayscale(100%)' : 'none',
                    }}
                  />
                  {!readOnly && (
                    <Tooltip
                      title={
                        deletedMainImage
                          ? 'Восстановить изображение'
                          : 'Удалить изображение'
                      }
                    >
                      <IconButton
                        size="small"
                        onClick={() =>
                          onToggleMainImage?.(deletedMainImage ?? false)
                        }
                        sx={{
                          position: 'absolute',
                          top: -15,
                          right: -15,
                          backgroundColor: 'rgba(255,255,255,0.8)',
                        }}
                      >
                        {deletedMainImage ? (
                          <RestoreIcon fontSize="small" />
                        ) : (
                          <CloseIcon fontSize="small" />
                        )}
                      </IconButton>
                    </Tooltip>
                  )}
                </Box>
              )}
            </Grid>

            <Grid size={12}>
              <Typography variant="h6" className="mb-2">
                Вопросы
              </Typography>
            </Grid>

            <FieldArray name="questions">
              {({ push, remove }) => (
                <>
                  {values.questions.map((question, qIndex) => (
                    <Box
                      key={qIndex}
                      className="border rounded p-6 mb-6"
                      sx={{ borderColor: '#ccc', backgroundColor: '#fafafa' }}
                    >
                      <Grid container spacing={2}>
                        <Grid size={11}>
                          <FormicTextField
                            name={`questions[${qIndex}].questionText`}
                            label="Текст вопроса"
                            disabled={readOnly}
                          />
                          <Grid container spacing={2} className="mt-2">
                            <Grid size={6}>
                              <FormikSelectField
                                name={`questions[${qIndex}].questionType`}
                                label="Тип вопроса"
                                options={questionTypeOptions}
                                disabled={readOnly}
                              />
                            </Grid>
                            <Grid size={6}>
                              <FormikCheckBoxField
                                name={`questions[${qIndex}].required`}
                                label="Обязательный вопрос"
                                disabled={readOnly}
                              />
                            </Grid>
                          </Grid>
                        </Grid>

                        {!readOnly && (
                          <Grid size={1}>
                            <Tooltip title="Удалить вопрос">
                              <IconButton
                                onClick={() => {
                                  const question = values.questions[qIndex];
                                  if ('id' in question && question.id) {
                                    const currentToDelete =
                                      'questionsToDelete' in values &&
                                      values.questionsToDelete
                                        ? values.questionsToDelete
                                        : [];
                                    setFieldValue('questionsToDelete', [
                                      ...currentToDelete,
                                      question.id,
                                    ]);
                                  }
                                  remove(qIndex);
                                }}
                              >
                                <CloseIcon />
                              </IconButton>
                            </Tooltip>
                          </Grid>
                        )}

                        <Grid size={12}>
                          <Divider sx={{ my: 2 }} />
                          <Typography variant="subtitle1" gutterBottom>
                            Варианты ответа
                          </Typography>

                          <FieldArray name={`questions[${qIndex}].answers`}>
                            {({ push: pushAnswer, remove: removeAnswer }) => (
                              <Box className="flex flex-col gap-4">
                                {question.answers.map((answer, aIndex) => {
                                  const imageUrl =
                                    typeof answer.image === 'string' &&
                                    answer.image.length > 0
                                      ? `${ADMIN_SERVER_BASE}/api/downloadImage?key=${answer.image}`
                                      : null;

                                  const answerId =
                                    'id' in answer ? answer.id : undefined;
                                  const isDeleted = !!(
                                    answerId &&
                                    deletedAnswerImages?.includes(
                                      Number(answerId),
                                    )
                                  );

                                  return (
                                    <Grid container spacing={2} key={aIndex}>
                                      <Grid size={10}>
                                        <Box
                                          display="flex"
                                          flexDirection="column"
                                          gap={2}
                                        >
                                          <FormicTextField
                                            name={`questions[${qIndex}].answers[${aIndex}].answerText`}
                                            label="Текст ответа"
                                            disabled={readOnly}
                                          />
                                          <FormicInputImage
                                            name={`questions[${qIndex}].answers[${aIndex}].image`}
                                            label="Выбрать изображение"
                                            description="Выберите одно изображение (не более 10Mb)"
                                            multiple={false}
                                          />
                                        </Box>

                                        {imageUrl && (
                                          <Box position="relative" mt={1}>
                                            <img
                                              src={imageUrl}
                                              alt={`answer-preview-${answerId}`}
                                              className="rounded-md w-[300px]"
                                              style={{
                                                filter: isDeleted
                                                  ? 'grayscale(100%)'
                                                  : 'none',
                                              }}
                                            />

                                            {!readOnly && Boolean(answerId) && (
                                              <Tooltip
                                                title={
                                                  isDeleted
                                                    ? 'Восстановить изображение'
                                                    : 'Удалить изображение'
                                                }
                                              >
                                                <IconButton
                                                  size="small"
                                                  onClick={() =>
                                                    onToggleAnswerImage?.(
                                                      Number(answerId),
                                                      isDeleted,
                                                    )
                                                  }
                                                  style={{
                                                    position: 'absolute',
                                                    top: 0,
                                                    right: 0,
                                                    backgroundColor:
                                                      'rgba(255, 255, 255, 0.8)',
                                                  }}
                                                >
                                                  {isDeleted ? (
                                                    <RestoreIcon fontSize="small" />
                                                  ) : (
                                                    <CloseIcon fontSize="small" />
                                                  )}
                                                </IconButton>
                                              </Tooltip>
                                            )}
                                          </Box>
                                        )}
                                      </Grid>

                                      {!readOnly && (
                                        <Grid size={2}>
                                          <Tooltip title="Удалить ответ">
                                            <IconButton
                                              onClick={() =>
                                                removeAnswer(aIndex)
                                              }
                                              size="small"
                                            >
                                              <CloseIcon fontSize="small" />
                                            </IconButton>
                                          </Tooltip>
                                        </Grid>
                                      )}
                                    </Grid>
                                  );
                                })}

                                {!readOnly && (
                                  <Button
                                    variant="outlined"
                                    startIcon={<AddIcon />}
                                    onClick={() =>
                                      pushAnswer({
                                        answerText: '',
                                        image: null,
                                      })
                                    }
                                  >
                                    Добавить ответ
                                  </Button>
                                )}
                              </Box>
                            )}
                          </FieldArray>
                        </Grid>
                      </Grid>
                    </Box>
                  ))}

                  {!readOnly && (
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={() =>
                        push({
                          questionText: '',
                          questionType: 1,
                          required: true,
                          answers: [{ answerText: '', image: null }],
                        })
                      }
                    >
                      Добавить вопрос
                    </Button>
                  )}
                </>
              )}
            </FieldArray>
          </Grid>

          {!readOnly && onSubmit && (
            <Button
              type="submit"
              variant="contained"
              className="bg-slate-600 mt-8"
            >
              Сохранить опрос
            </Button>
          )}
        </Form>
      )}
    </Formik>
  );
};

export default SurveyForm;
