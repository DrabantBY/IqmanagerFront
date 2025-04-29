import { FormikValues } from 'formik';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addNotification } from '../../../store/Notifications/notificationsSlice';
import { useGetPersonalPerformerDataQuery } from '../../PAGES/Backoffice/Sections/PersonalSection/PersonalPerformerForm/model/api/personalPerformerFormApi';
import Button from '../../UI/Buttons/Button';
import ErrorContainer from '../../UI/Errors/ErrorContainer';
import { LoaderMain } from '../../UI/Loaders/LoaderMain';
import { LoaderSmall } from '../../UI/Loaders/LoaderSmall';
import FormikStepComponent from '../Formik/FormikStepComponent';
import { FormikStepper } from '../Formik/FormikStepper';
import GeneralDataForm from './Forms/GeneralDataForm';
import IndividualEntrepreneurForm from './Forms/IndividualEntrepreneurForm';
import LegalEntityForm from './Forms/LegalEntityForm';
import LegalStatusForm from './Forms/LegalStatusForm';
import OrganizationDirectorPassportDataForm from './Forms/OrganizationDirectorPassportDataForm';
import PassportDataForm from './Forms/PassportDataForm';
import PassportPhotosForm from './Forms/PassportPhotoForm';
import RegistrationINNForm from './Forms/RegistrationINNForm';
import SignatureForm from './Forms/SignatureForm';
import { useSendContractFormMutation } from './model/api/contractFormApi';
import {
  IPForms,
  LegalEntityForms,
  NaturalPersonForms,
  SelfemployedForms,
} from './model/const/formsSteps';
import { FilesKeys } from './model/const/keys';
import {
  FormStepType,
  LegalStatusEnum,
} from './model/types/performerDataTypes';
import { mapFormDataToLegalStatusKey } from './model/utils/mapDataToLegalStatusKey';
import { transformFormikValues } from './model/utils/transformFormikValues';
import { useAppDispatch } from '../../../store/store';

interface PerformerDataModalProps {
  setIsVisibleContractForm?: React.Dispatch<React.SetStateAction<boolean>>;
}

const PerformerContractForm = ({
  setIsVisibleContractForm,
}: PerformerDataModalProps) => {
  const debug = false;
  const [legalStatus, setLegalStatus] = useState<LegalStatusEnum>(
    LegalStatusEnum.SELF_EMPLOYED,
  );

  const dispatch = useAppDispatch();

  const [sendFormData, { isLoading: isSendContractLoading }] =
    useSendContractFormMutation();

  const {
    data: performerData,
    isLoading,
    error,
  } = useGetPersonalPerformerDataQuery();

  if (error) {
    return (
      <ErrorContainer title={'Не удалось получить данные о исполнителе'} />
    );
  }

  if (isLoading) {
    return <LoaderMain />;
  }

  const initialValues = {
    activities: 'Свадьба',
    country: performerData?.country || '',
    fullName: performerData?.fullName || '',
    inn: performerData?.inn || '',
    lastName: performerData?.lastName || '',
    legalStatus: LegalStatusEnum.SELF_EMPLOYED,
    mail: performerData?.mail || '',
    name: performerData?.name || '',
    passportMain: '',
    passportRegistration: '',
    passportWithPerson: '',
    patronymic: performerData?.patronymic || '',
    phone: performerData?.phone || '',
    region: performerData?.region || '',
    registrationAddress: performerData?.registrationAddress || '',
    series: performerData?.series || '',
    number: performerData?.number || '',
    signature: '',
    unitCode: performerData?.unitCode || '',
    whenIssued: performerData?.whenIssued || '',
    whoIssued: performerData?.whoIssued || '',
    actingOnTheBasics: '',
    bank: performerData?.bankName || '',
    bik: performerData?.bik || '',
    correspondentAccount: performerData?.correspondentAccount || '',
    settlementAccount: performerData?.settlementAccount || '',
    fullNameOrg: '',
    KPP: '',
    OGRN: '',
    organisationAddress: '',
    phoneOrg: '',
    IPName: '',
    address: performerData?.address || '',
    policy: '',
    city: '',
  };

  const steps: FormStepType[] = [
    GeneralDataForm({ debug }),
    LegalStatusForm({ setLegalStatus, legalStatus }),
    IndividualEntrepreneurForm({ debug }),
    LegalEntityForm({ debug }),
    OrganizationDirectorPassportDataForm({ debug }),
    PassportDataForm({ debug }),
    RegistrationINNForm({ debug }),
    PassportPhotosForm({ debug }),
    SignatureForm({ debug }),
  ];

  const handleSubmit = async (values: FormikValues) => {
    const transfromedValues = transformFormikValues(values);
    const legalStatus = values.legalStatus;

    const formData = new FormData();
    const formDataToSend = mapFormDataToLegalStatusKey(
      legalStatus,
      formData,
      transfromedValues,
    );

    FilesKeys.forEach((key) => {
      if (key === 'signature') {
        formDataToSend.append(key, values[key], 'signature.png');
      } else {
        formDataToSend.append(key, values[key]);
      }
    });

    try {
      const res = await sendFormData(formDataToSend).unwrap();
      if (res !== 'Successfully send data for first Stage Contract') {
        throw new Error('Не удалось отправить данные для контракта');
      }
      dispatch(
        addNotification({
          message: 'Данные для контракта отправлены',
          styles: 'SUCCESS',
        }),
      );
      if (setIsVisibleContractForm) {
        setIsVisibleContractForm(false);
      }
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Не удалось отправить данные для контракта',
          styles: 'ERROR',
        }),
      );
    }
  };

  if (isSendContractLoading) {
    return <LoaderSmall />;
  }

  return (
    <div className="p-6 flex flex-col items-center lg:w-1/2 md:w-3/4 sm:w-full bg-white rounded-iqXS">
      <h3 className="subtitle font-bold mb-6 text-iqPurple">
        Оформление договора онлайн
      </h3>

      <FormikStepper
        initialValues={{
          ...initialValues,
        }}
        enableReinitialize={true}
        onSubmit={(values) => handleSubmit(values)}
      >
        {steps
          .filter((step) => {
            switch (legalStatus) {
              case LegalStatusEnum.INDIVIDUAL_ENTREPRENEUR:
                if (IPForms.includes(step.step)) {
                  return true;
                } else {
                  return false;
                }
              case LegalStatusEnum.LEGAL_PERSON:
                if (LegalEntityForms.includes(step.step)) {
                  return true;
                } else {
                  return false;
                }
              case LegalStatusEnum.NATURAL_PERSON:
                if (NaturalPersonForms.includes(step.step)) {
                  return true;
                } else {
                  return false;
                }
              case LegalStatusEnum.SELF_EMPLOYED:
                if (SelfemployedForms.includes(step.step)) {
                  return true;
                } else {
                  return false;
                }
                break;

              default:
                break;
            }
          })
          .map((step) => (
            <FormikStepComponent
              component={step.component}
              stepHeader={step.header}
              validationSchema={step.validationSchema}
              key={`performer-modal-${step.header}`}
            />
          ))}
      </FormikStepper>
      <Button
        type="button"
        title="Отмена"
        style="FANCY"
        onClick={() => {
          if (setIsVisibleContractForm) {
            setIsVisibleContractForm(false);
          }
        }}
        className="mt-8 ml-auto"
      />
    </div>
  );
};

export default PerformerContractForm;
