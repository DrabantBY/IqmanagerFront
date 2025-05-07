import React from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Card,
  CardContent,
  CardActions,
  Chip,
  Divider,
  Fab,
  FormHelperText,
  Grid,
  IconButton,
  LinearProgress,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import { ExpandMore, Delete, Add, Save } from '@mui/icons-material';
import { Formik, Form, FieldArray } from 'formik';
import * as Yup from 'yup';
import { CreateSurveyRequest, EditSurveyRequest } from '../../model/types';
import FormicTextField from 'components/PAGES/CMS/Shared/Formic/FormicTextField';
import FormicInputImage from 'components/PAGES/CMS/Shared/Formic/FormicInputImage';
import FormikSelectField from 'components/PAGES/CMS/Shared/Formic/FormikSelectField';
import FormikCheckBoxField from 'components/PAGES/CMS/Shared/Formic/FormikCheckboxField';
import Button from 'components/UI/Buttons/Button';
import { answerWord, collectErrors, getPreviewUrl } from './helpers';


const questionTypeOptions = [
  { value: 1, label: 'Один ответ' },
  { value: 2, label: 'Несколько вариантов ответа' },
];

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

export default function SurveyForm({
  initialValues,
  onSubmit = () => {},
  readOnly = false,
}: SurveyFormProps) {

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={SurveySchema}
      onSubmit={onSubmit}
      validateOnBlur
    >
      {({
        values,
        handleSubmit,
        setFieldValue,
        isSubmitting,
        errors,
        isValid,
      }) => {
        /* progress bar */
        const filled = values.questions.filter(q => q.questionText).length;
        const progress = (filled / values.questions.length) * 100 || 0;
        const preview = getPreviewUrl(values.image);
        return (
          <Form noValidate onSubmit={handleSubmit}>
            {/* MAIN CARD */}
            <Card elevation={3}>
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{ borderRadius: 1 }}
              />

              <CardContent>
                <Stack spacing={3}>
                  {/* EVENT TYPE + MAIN IMAGE */}
                  <Grid container spacing={2}>
                    <Grid size={6}>
                      <FormicTextField
                        name="eventType"
                        label="Название опроса"
                        disabled={readOnly}
                        fullWidth
                      />
                    </Grid>

                    <Grid size={6}>
                      <FormicInputImage
                        name="image"
                        label="Обложка опроса"
                        description="JPEG/PNG до 10 MB"
                        disabled={readOnly}
                      />
                      {preview && (
                        <Box mt={1}>
                          <img
                            src={preview}
                            alt="survey-cover"
                            style={{ width: 160, borderRadius: 8, objectFit: 'cover' }}
                          />
                        </Box>
                      )}
                      <FormHelperText>
                        Рекомендуемое соотношение 4 × 3
                      </FormHelperText>
                    </Grid>
                  </Grid>

                  {/* QUESTIONS LIST */}
                  <FieldArray name="questions">
                    {({ push, remove }) => (
                      <>
                        {values.questions.map((q, i) => (
                          <Accordion
                            key={i}
                            disableGutters
                            sx={{ bgcolor: 'white' }}
                          >
                            <AccordionSummary 
                              expandIcon={<ExpandMore />}
                              sx={{
                                '&:hover': {
                                  bgcolor: 'transparent',
                                },
                              }}
                            >
                              <Stack
                                direction="row"
                                spacing={1}
                                alignItems="center"
                                sx={{ width: 1 }}
                              >
                                <Typography variant="subtitle1" noWrap>
                                  {`Вопрос ${i + 1}: ${q.questionText}`|| `Вопрос ${i + 1}`}
                                </Typography>
                                {q.required && (
                                  <Chip
                                    label="Обязательный"
                                    color="error"
                                    size="small"
                                  />
                                )}
                                <Box sx={{ flexGrow: 1 }} />
                                <Chip
                                  label={`${q.answers.length} ${answerWord(q.answers.length)}`}
                                  size="small"
                                  variant="outlined"
                                />
                                {!readOnly && (
                                  <Tooltip title="Удалить вопрос">
                                    <IconButton
                                      size="small"
                                      onClick={() => remove(i)}
                                    >
                                      <Delete fontSize="small" />
                                    </IconButton>
                                  </Tooltip>
                                )}
                              </Stack>
                            </AccordionSummary>

                            <AccordionDetails>
                              <Stack spacing={2}>
                                {/* QUESTION TEXT / TYPE / REQUIRED */}
                                <FormicTextField
                                  name={`questions[${i}].questionText`}
                                  label="Текст вопроса"
                                  fullWidth
                                  disabled={readOnly}
                                />

                                <Grid container spacing={2}>
                                  <Grid size={6}>
                                    <FormikSelectField
                                      name={`questions[${i}].questionType`}
                                      label="Тип вопроса"
                                      options={questionTypeOptions}
                                      disabled={readOnly}
                                    />
                                  </Grid>
                                  <Grid size={6}>
                                    <FormikCheckBoxField
                                      name={`questions[${i}].required`}
                                      label="Обязательный"
                                      disabled={readOnly}
                                    />
                                  </Grid>
                                </Grid>

                                <Divider />

                                {/* ANSWERS */}
                                <Typography variant="subtitle2">
                                  Ответы
                                </Typography>
                                <FieldArray name={`questions[${i}].answers`}>
                                  {({
                                    push: pushAnswer,
                                    remove: removeAnswer,
                                  }) => (
                                    <>
                                     {q.answers.map((a, j) => {
                                        const answerPreview = getPreviewUrl(a.image);

                                        return (
                                          <Stack
                                            key={j}
                                            direction="row"
                                            spacing={2}
                                            alignItems="flex-start"
                                          >
                                            <FormicTextField
                                              name={`questions[${i}].answers[${j}].answerText`}
                                              label="Текст ответа"
                                              fullWidth
                                              disabled={readOnly}
                                            />

                                            <FormicInputImage
                                              name={`questions[${i}].answers[${j}].image`}
                                              label="Изображение"
                                              multiple={false}
                                              disabled={readOnly}
                                            />

                                            {answerPreview && (
                                              <Box
                                                sx={{
                                                  width: 200,
                                                  borderRadius: 1,
                                                  overflow: 'hidden',
                                                  border: '1px solid #eee',
                                                }}
                                              >
                                                <img
                                                  src={answerPreview}
                                                  alt={`answer-${j}`}
                                                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                />
                                              </Box>
                                            )}

                                            {!readOnly && (
                                              <Tooltip title="Удалить ответ">
                                                <IconButton size="small" onClick={() => removeAnswer(j)}>
                                                  <Delete fontSize="small" />
                                                </IconButton>
                                              </Tooltip>
                                            )}
                                          </Stack>
                                        );
                                      })}

                                      {!readOnly && (
                                        <Stack direction="row" spacing={1} mt={1}>
                                          <Tooltip title="Добавить ответ">
                                            <Fab
                                              size="small"
                                              color="primary"
                                              onClick={() =>
                                                pushAnswer({
                                                  answerText: '',
                                                  image: null,
                                                })
                                              }
                                            >
                                              <Add />
                                            </Fab>
                                          </Tooltip>

                                          <Tooltip title="Добавить вариант 'Другое'">
                                            <Fab
                                              size="small"
                                              color="secondary"
                                              onClick={() =>
                                                pushAnswer({
                                                  answerText: 'Другое',
                                                  image: null,
                                                })
                                              }
                                            >
                                              <Add />
                                            </Fab>
                                          </Tooltip>
                                        </Stack>
                                      )}
                                    </>
                                  )}
                                </FieldArray>
                              </Stack>
                            </AccordionDetails>
                          </Accordion>
                        ))}

                        {!readOnly && (
                          <Fab
                            color="secondary"
                            variant="extended"
                            sx={{ alignSelf: 'flex-start', mt: 2 }}
                            onClick={() =>
                              push({
                                questionText: '',
                                questionType: 1,
                                required: true,
                                answers: [{ answerText: '', image: null }],
                              })
                            }
                          >
                            <Add sx={{ mr: 1 }} />
                            Добавить вопрос
                          </Fab>
                        )}
                      </>
                    )}
                  </FieldArray>

                  {/* GLOBAL FORM ERRORS */}

                  {errors && Object.keys(errors).length > 0 && (
                    <Box sx={{ my: 2 }}>
                      {collectErrors(errors).map((msg, idx) => (
                        <Typography
                          key={idx}
                          variant="subtitle2"
                          color="error"
                          sx={{ display: 'block', lineHeight: 1.4 }}
                        >
                          • {msg}
                        </Typography>
                      ))}
                    </Box>
                  )}
                </Stack>
              </CardContent>

              {/* CARD ACTIONS */}
              {!readOnly && (
                <CardActions
                  sx={{
                    justifyContent: 'center',
                    position: { xs: 'static', sm: 'relative' },
                  }}
                >
                  <Button
                    isLoading={isSubmitting}
                    type="submit"
                    style="FANCY"
                    title="Сохранить"
                    className="self-center"
                    disabled={isSubmitting || !isValid}
                  />
                </CardActions>
              )}
            </Card>

            {/* FLOATING SUBMIT (mobile) */}
            {!readOnly && (
              <Fab
                color="primary"
                aria-label="save"
                type="submit"
                sx={{
                  position: 'fixed',
                  bottom: 24,
                  right: 24,
                  display: { sm: 'none' },
                }}
              >
                <Save />
              </Fab>
            )}
          </Form>
        );
      }}
    </Formik>
  );
}
