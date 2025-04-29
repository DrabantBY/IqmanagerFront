import React from 'react';
import { Formik, Form, FieldArray, FormikValues } from 'formik';
import * as Yup from 'yup';
import { Box, Button, Grid, Typography, IconButton, Tooltip, Divider } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import { CreateSurveyRequest } from '../../model/types';
import FormicTextField from '../../../../Shared/Formic/FormicTextField';
import FormikSelectField from '../../../../Shared/Formic/FormikSelectField';
import FormikCheckBoxField from '../../../../Shared/Formic/FormikCheckboxField';
// import FormicInputImage from '../../../../Shared/Formic/FormicInputImage'; 

const SurveySchema = Yup.object().shape({
  eventType: Yup.string().required('Название опроса обязательно'),
  image: Yup.mixed(),
  questions: Yup.array()
    .of(
      Yup.object().shape({
        questionText: Yup.string().required('Текст вопроса обязателен'),
        questionType: Yup.number().oneOf([1, 2]).required('Тип вопроса обязателен'),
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
  initialValues: CreateSurveyRequest;
  onSubmit?: (values: CreateSurveyRequest) => void;
  readOnly?: boolean;
}

const SurveyForm: React.FC<SurveyFormProps> = ({ initialValues, onSubmit, readOnly }) => {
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
      {({ values, handleSubmit }) => (
        <Form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <Grid container spacing={2}>
            <Grid size={12}>
              <FormicTextField name="eventType" label="Название опроса" disabled={readOnly} />
            </Grid>

            {/* <Grid size={12}><FormicInputImage name="image" /></Grid> */}

            <Grid size={12}>
              <Typography variant="h6" className="mb-2">Вопросы</Typography>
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
                              <IconButton onClick={() => remove(qIndex)}>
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
                                {question.answers.map((answer, aIndex) => (
                                  <Grid container spacing={2} key={aIndex}>
                                    <Grid size={10}>
                                      <FormicTextField
                                        name={`questions[${qIndex}].answers[${aIndex}].answerText`}
                                        label="Текст ответа"
                                        disabled={readOnly}
                                      />
                                    </Grid>

                                    {!readOnly && (
                                      <Grid size={2}>
                                        <Tooltip title="Удалить ответ">
                                          <IconButton
                                            onClick={() => removeAnswer(aIndex)}
                                            size="small"
                                          >
                                            <CloseIcon fontSize="small" />
                                          </IconButton>
                                        </Tooltip>
                                      </Grid>
                                    )}
                                  </Grid>
                                ))}

                                {!readOnly && (
                                  <Button
                                    variant="outlined"
                                    startIcon={<AddIcon />}
                                    onClick={() =>
                                      pushAnswer({ answerText: '', image: null })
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
