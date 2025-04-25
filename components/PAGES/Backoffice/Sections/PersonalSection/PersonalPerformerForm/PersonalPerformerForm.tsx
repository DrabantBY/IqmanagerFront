import { FormikValues } from 'formik';
import { addNotification } from '../../../../../../store/Notifications/notificationsSlice';
import FormikStepComponent from '../../../../../Modal/Formik/FormikStepComponent';
import { FormikStepper } from '../../../../../Modal/Formik/FormikStepper';
import GeneralDataForm from '../../../../../Modal/PerformerData/Forms/GeneralDataForm';
import PassportDataForm from '../../../../../Modal/PerformerData/Forms/PassportDataForm';
import RegistrationINNForm from '../../../../../Modal/PerformerData/Forms/RegistrationINNForm';
import { FormStepType } from '../../../../../Modal/PerformerData/model/types/performerDataTypes';
import { transformFormikValues } from '../../../../../Modal/PerformerData/model/utils/transformFormikValues';
import ErrorContainer from '../../../../../UI/Errors/ErrorContainer';
import { LoaderMain } from '../../../../../UI/Loaders/LoaderMain';
import BankForm from './Forms/BankForm';
import {
  useGetPersonalPerformerDataQuery,
  useSendPersonalPerformerFormMutation,
} from './model/api/personalPerformerFormApi';
import { useAppDispatch } from '../../../../../../store/store';

const PersonalPerformerForm = () => {
  const debug = false;
  const dispatch = useAppDispatch();

  const [sendPersonalPerformerData, { isLoading: isSendLoading }] =
    useSendPersonalPerformerFormMutation();

  const {
    data: performerData,
    isLoading,
    error,
    refetch,
  } = useGetPersonalPerformerDataQuery();

  if (error) {
    return (
      <ErrorContainer title={'Не удалось получить данные о исполнителе'} />
    );
  }

  if (isLoading || isSendLoading) {
    return <LoaderMain />;
  }

  const initialValues = {
    country: performerData?.country || '',
    fullName: performerData?.fullName || '',
    inn: performerData?.inn || '',
    lastName: performerData?.lastName || '',
    mail: performerData?.mail || '',
    name: performerData?.name || '',
    patronymic: performerData?.patronymic || '',
    phone: performerData?.phone || '',
    region: performerData?.region || '',
    city: '',
    registrationAddress: performerData?.registrationAddress || '',
    series: performerData?.series || '',
    number: performerData?.number || '',
    unitCode: performerData?.unitCode || '',
    whenIssued: performerData?.whenIssued || '',
    whoIssued: performerData?.whoIssued || '',
    bankName: performerData?.bankName || '',
    bik: performerData?.bik || '',
    correspondentAccount: performerData?.correspondentAccount || '',
    settlementAccount: performerData?.settlementAccount || '',
    fullNameOfCardOwner: performerData?.fullNameOfCardOwner || '',
    bankAddress: performerData?.bankAddress || '',
    // cardNumber: performerData?.cardNumber || '',
    address: performerData?.address || '',
    policy: '',
  };

  const steps: FormStepType[] = [
    GeneralDataForm({ debug }),
    PassportDataForm({ debug }),
    RegistrationINNForm({ debug }),
    BankForm({ debug }),
  ];

  const handleSubmit = async (values: FormikValues, resetForm) => {
    const transfromedValues = transformFormikValues(values);
    try {
      const res = await sendPersonalPerformerData(transfromedValues).unwrap();
      if (res !== 'Successful edited data') {
        throw new Error('Не удалось отправить ваши данные');
      } else {
        dispatch(
          addNotification({
            message: 'Данные успешно обновлены',
            styles: 'SUCCESS',
          }),
        );
        refetch();
        resetForm();
      }
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Не удалось отправить ваши данные',
          styles: 'ERROR',
        }),
      );
    }
  };

  return (
    <div className="p-6 flex flex-col items-center lg:w-1/2 md:w-3/4 sm:w-full bg-white rounded-iqXS">
      <h3 className="subtitle font-bold mb-6 text-iqPurple">Личные данные</h3>
      <FormikStepper
        initialValues={{
          ...initialValues,
        }}
        enableReinitialize={true}
        onSubmit={(values, { resetForm }) => handleSubmit(values, resetForm)}
        resetToFirstStep={true}
      >
        {steps.map((step) => (
          <FormikStepComponent
            component={step.component}
            stepHeader={step.header}
            validationSchema={step.validationSchema}
            key={`performer-modal-${step.header}`}
          />
        ))}
      </FormikStepper>
    </div>
  );
};

export default PersonalPerformerForm;
