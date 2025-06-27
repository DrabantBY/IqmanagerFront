import { useTranslation } from 'next-i18next';
import { useDispatch } from 'react-redux';
import * as Yup from 'yup';
import { fetchHeaderData } from '../../../../store/HeaderData/headerSlice';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { addNotification } from '../../../../store/Notifications/notificationsSlice';
import ModalHeader from '../../Components/ModalHeader';
import ModalWrapper from '../../Components/ModalWrapper';
import FormikStepComponent from '../../Formik/FormikStepComponent';
import { FormikStepper } from '../../Formik/FormikStepper';
import PerformerPersonalDataForm from './PersonalDataForm/PerformerPersonalDataForm';
import { useDeviceDetect } from '../../../../hooks/useDeviceDetect';
import { useAvatarDrawerActions } from '../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import { PERFORMER_SERVER_BASE } from '../../../../consts/url';
import { useCancelFormAction } from '../../../../hooks/useCancelAvatarDrawer';
import { CloseIcon } from '../../../UI/Icons';
import { useAppDispatch } from '../../../../store/store';
import { FormStepsType } from 'components/Modal/OrderModal/OrderFormBase/OrderFormBase';

const ProceedPerformerRegistrationForm = () => {
  const initialValues = {
    firstName: '',
    secondName: '',
    mail: '',
    socialLink: '',
    // country: "",
    // region: "",
    // city: "",
  };

  const { handleCancel } = useCancelFormAction();

  enum StepsEnum {
    personal_data = 'personal_data',
  }
  const { t } = useTranslation('modals');

  const steps: FormStepsType = [
    {
      component: <PerformerPersonalDataForm />,
      header: '',
      step: StepsEnum.personal_data,
      validationSchema: Yup.object().shape({
        firstName: Yup.string().required('Поле Имя обязательно для заполнения'),
        secondName: Yup.string().required(
          'Поле Фамилия обязательно для заполнения',
        ),
        mail: Yup.string()
          .email('Некорректный адрес электронной почты')
          .required('Почта обязательна для заполнения'),
        socialLink: Yup.string(),
        // country: Yup.string().required(t("field-required")),
        // region: Yup.string().required(t("field-required")),
        // city: Yup.string().required(t("field-required")),
      }),
    },
  ];

  const dispatch = useAppDispatch();
  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  return (
    <ModalWrapper shouldBeWide={false} styles="bg-white">
      {isMobile && (
        <CloseIcon
          onClick={handleCancel}
          className="absolute top-[20px] right-[20px] cursor-pointer"
          width={18}
          height={18}
          color="#CCCCCC"
        />
      )}
      <ModalHeader title={t('personal-data')}></ModalHeader>
      <FormikStepper
        initialValues={initialValues}
        enableReinitialize={true}
        onSubmit={async (values) => {
          const data = {
            name: values.firstName,
            lastName: values.secondName,
            mail: values.mail,
            web: values.socialLink,
            country: values.country,
            region: values.region,
            city: values.city,
          };
          const res = await fetch(`${PERFORMER_SERVER_BASE}/api/addData/`, {
            headers: {
              'Content-Type': 'application/json',
            },
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify(data),
          });
          if (res.ok) {
            if (isMobile) {
              setIsDrawerOpen(true);
              setDrawerChildren(null);
              dispatch(fetchHeaderData('ROLE_PERFORMER'));
            } else {
              dispatch(fetchHeaderData('ROLE_PERFORMER'));
              dispatch(toggleModalOn('SUCCESS'));
            }
          } else {
            if (isMobile) {
              setIsDrawerOpen(false);
            }
            dispatch(
              addNotification({
                styles: 'ERROR',
                message: t('error'),
              }),
            );
          }
        }}
      >
        {steps.map((step) => (
          <FormikStepComponent
            stepHeader={step.header}
            component={step.component}
            validationSchema={step.validationSchema}
            key={`orderModal-step-${step.step}`}
          />
        ))}
      </FormikStepper>
    </ModalWrapper>
  );
};

export default ProceedPerformerRegistrationForm;
