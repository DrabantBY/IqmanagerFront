import { useTranslation } from 'next-i18next';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import { fetchHeaderData } from '../../../../store/HeaderData/headerSlice';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { addNotification } from '../../../../store/Notifications/notificationsSlice';
import ModalHeader from '../../Components/ModalHeader';
import ModalWrapper from '../../Components/ModalWrapper';
import FormikStepComponent from '../../Formik/FormikStepComponent';
import { FormikStepper } from '../../Formik/FormikStepper';
import PersonalDataForm from './PersonalDataForm/PersonalDataForm';
import { useDeviceDetect } from '../../../../hooks/useDeviceDetect';
import { useAvatarDrawerActions } from '../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import { CLIENT_SERVER_BASE } from '../../../../consts/url';
import { useCancelFormAction } from '../../../../hooks/useCancelAvatarDrawer';
import { CloseIcon } from '../../../UI/Icons';
import { useGetUserDataQuery } from '../../../../store/api/iqmApi';
import { AppState, useAppDispatch } from '../../../../store/store';
import { useEffect, useState } from 'react';
import { FormStepsType } from 'components/Modal/OrderModal/OrderFormBase/OrderFormBase';

const ProceedRegistrationForm = () => {
  const [refetchToggle, setRefetchToggle] = useState(false);
  const modalContent = useSelector((state: AppState) => state.modal.content);

  const { data } = useGetUserDataQuery(refetchToggle, {
    refetchOnMountOrArgChange: true,
  });

  useEffect(() => {
    if (modalContent === '') {
      setRefetchToggle((refetchToggle) => !refetchToggle);
    }
  }, [modalContent]);

  const initialValues = {
    firstName: data?.name || '',
    secondName: data?.lastName || '',
    email: data?.email || '',
    socialLink: data?.web || '',
    country: data?.country || '',
    region: data?.region || '',
    city: data?.city || '',
  };

  enum StepsEnum {
    personal_data = 'personal_data',
  }
  const { t } = useTranslation('modals');
  // const userData = useSelector((state: AppState) => state.header.data);

  const steps: FormStepsType = [
    {
      component: <PersonalDataForm />,
      header: '',
      step: StepsEnum.personal_data,
      validationSchema: Yup.object().shape({
        firstName: Yup.string().required('Поле Имя обязательно для заполнения'),
        secondName: Yup.string().required(
          'Поле Фамилия обязательно для заполнения',
        ),
        email: Yup.string()
          .email('Некорректный адрес электронной почты')
          .required('Почта обязательна для заполнения'),
        socialLink: Yup.string(),
        country: Yup.string().required(
          'Поле Страна обязательно для заполнения',
        ),
        region: Yup.string().required(
          'Поле Область обязательно для заполнения',
        ),
        city: Yup.string().required('Поле Город обязательно для заполнения'),
      }),
    },
  ];

  const dispatch = useAppDispatch();
  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const { handleCancel } = useCancelFormAction();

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
      <ModalHeader title={t('personal-data')} />
      <FormikStepper
        initialValues={initialValues}
        enableReinitialize={true}
        onSubmit={async (values) => {
          const data = {
            name: values.firstName,
            lastName: values.secondName,
            email: values.email,
            web: values.socialLink,
            country: values.country,
            region: values.region,
            city: values.city,
          };
          const res = await fetch(`${CLIENT_SERVER_BASE}/api/addData/`, {
            headers: {
              'Content-Type': 'application/json',
            },
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify(data),
          });
          if (res.ok) {
            if (isMobile) {
              dispatch(fetchHeaderData('ROLE_USER'));
              setDrawerChildren(null);
            } else {
              dispatch(fetchHeaderData('ROLE_USER'));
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

export default ProceedRegistrationForm;
