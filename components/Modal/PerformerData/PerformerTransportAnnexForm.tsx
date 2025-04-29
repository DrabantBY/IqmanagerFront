import { Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { addNotification } from '../../../store/Notifications/notificationsSlice';
import { useSendTransportAnnexMutation } from './model/api/contractFormApi';
import { PerformerTranportAnnexFormData } from './model/types/ContractFormSchema';
import CustomFormikInputField from '../Formik/Fields/CustomFormikInputField';
import Button from '../../UI/Buttons/Button';
import { LoaderSmall } from '../../UI/Loaders/LoaderSmall';
import { useAppDispatch } from '../../../store/store';

interface PerformerTransportAnnexFormProps {
  setIsTransportAnnexFormVisible: (arg: boolean) => void;
}

const PerformerTransportAnnexForm = (
  props: PerformerTransportAnnexFormProps,
) => {
  const { setIsTransportAnnexFormVisible } = props;
  const dispatch = useAppDispatch();
  const [sendTransportData, { isLoading: isSendAnnexLoading }] =
    useSendTransportAnnexMutation();

  const initialValues: PerformerTranportAnnexFormData = {
    transportType: '',
    brandAndModel: '',
    registerSign: '',
    engineNumber: '',
    price: 0,
    yearOfManufactureCar: '2000',
    issuedBy: '',
  };

  const handleSubmit = async (values: typeof initialValues, { resetForm }) => {
    try {
      const res = await sendTransportData(values).unwrap();
      if (res !== 'Successfully added annex') {
        throw new Error('Failed to send  transport data');
      } else {
        dispatch(
          addNotification({
            styles: 'SUCCESS',
            message: 'Данные для доп. соглашения успешно отправлены',
          }),
        );
        resetForm();
        setIsTransportAnnexFormVisible(false);
      }
    } catch (error) {
      dispatch(
        addNotification({
          styles: 'ERROR',
          message: 'Не удалось отправить данные для доп. соглашения',
        }),
      );
    }
  };

  if (isSendAnnexLoading) {
    return <LoaderSmall />;
  }

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={handleSubmit}
      validationSchema={Yup.object().shape({
        transportType: Yup.string().required('Поле обязательно для заполнения'),
        brandAndModel: Yup.string().required('Поле обязательно для заполнения'),
        registerSign: Yup.string().required('Поле обязательно для заполнения'),
        price: Yup.number().required('Поле обязательно для заполнения'),
        engineNumber: Yup.string().required('Поле обязательно для заполнения'),
        yearOfManufactureCar: Yup.string()
          .matches(/^[1-9][0-9]{3}$/, 'Неверный формат')
          .required('Поле обязательно для заполнения'),
        issuedBy: Yup.string().required('Поле обязательно для заполнения'),
      })}
    >
      {({ isSubmitting }) => {
        return (
          <div className="p-6 lg:w-1/2 md:w-3/4 sm:w-full bg-white rounded-iqXS">
            <h3 className="boldText mb-6 text-center">
              Заключение дополнительного соглашения &quot;Транспорт&quot;
            </h3>
            <Form className="w-full animate-fadein flex flex-col items-center">
              <Field
                component={CustomFormikInputField}
                name={'transportType'}
                label={'Тип транспорта'}
              />
              <Field
                component={CustomFormikInputField}
                name={'brandAndModel'}
                label={'Марка и модель'}
              />
              <Field
                component={CustomFormikInputField}
                name={'registerSign'}
                label={'Регистрационный знак'}
              />
              <Field
                component={CustomFormikInputField}
                name={'engineNumber'}
                label={'Номер двигателя'}
              />
              <Field
                component={CustomFormikInputField}
                name={'price'}
                label={'Стоимость транспортного средства'}
                type={'number'}
              />
              <Field
                component={CustomFormikInputField}
                name={'yearOfManufactureCar'}
                label={'Год выпуска'}
              />
              <Field
                component={CustomFormikInputField}
                name={'issuedBy'}
                label={'Где зарегестрировано транспортное средство'}
              />
              <Button
                style="FANCY"
                title={'Отправить'}
                type="submit"
                isLoading={isSubmitting}
              />
            </Form>
          </div>
        );
      }}
    </Formik>
  );
};

export default PerformerTransportAnnexForm;
