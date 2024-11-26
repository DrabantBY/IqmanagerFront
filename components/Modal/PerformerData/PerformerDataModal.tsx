import React, { useEffect, useRef, useState } from "react";
import ModalWrapper from "../Components/ModalWrapper";
import ModalHeader from "../Components/ModalHeader";
import { LoginIcon } from "@heroicons/react/outline";
import { FormikStepper } from "../Formik/FormikStepper";
import * as Yup from "yup";
import FormikStepComponent from "../Formik/FormikStepComponent";
import LegalStatusForm, { LegalStatusEnum } from "./Forms/LegalStatusForm";
import GeneralDataForm from "./Forms/GeneralDataForm";
import PassportDataForm from "./Forms/PassportDataForm";
import RegistrationINNForm from "./Forms/RegistrationINNForm";
import PassportPhotosForm from "./Forms/PassportPhotoForm";
import SignatureForm from "./Forms/SignatureForm";
import IndividualEntrepreneurForm from "./Forms/IndividualEntrepreneurForm";
import LegalEntityForm from "./Forms/LegalEntityForm";
import OrganizationDirectorPassportDataForm from "./Forms/OrganizationDirectorPassportDataForm";
import { useTranslation } from "next-i18next";

export enum PerformerDataFormsEnum {
  GENERAL_DATA = "GENERAL_DATA", // done
  LEGAL_STATUS = "LEGAL_STATUS", // done
  PASSPORT_DATA = "PASSPORT_DATA", // done
  REGISTRATION_INN = "REGISTRATION_INN", // done
  PASSPORT_PHOTOS = "PASSPORT_PHOTOS", // done
  SIGNATURE = "SIGNATURE", // done
  INDIVIDUAL_ENTR_FORM = "INDIVIDUAL_ENTR_FORM", //done
  LEGAL_ENTITY_FORM = "LEGAL_ENTITY_FORM", //done
  ORGANIZATION_DIRECTOR_PASSPORT_FORM = "ORGANIZATION_DIRECTOR_PASSPORT_FORM",
}

const PerformerDataModal = () => {
  const debug = true;
  const [legalStatus, setLegalStatus] = useState<LegalStatusEnum>(
    LegalStatusEnum.INDIVIDUAL_ENTREPRENEUR
  );
  const steps: FormStepType[] = [
    LegalStatusForm({ setLegalStatus, legalStatus }),
    GeneralDataForm({ debug: debug }),
    PassportDataForm({ debug }),
    RegistrationINNForm({ debug }),
    PassportPhotosForm({ debug }),
    SignatureForm({ debug }),
    IndividualEntrepreneurForm({ debug }),
    LegalEntityForm({ debug }),
    OrganizationDirectorPassportDataForm({ debug }),
  ];

  const IPForms = [
    PerformerDataFormsEnum.LEGAL_STATUS,
    PerformerDataFormsEnum.GENERAL_DATA,
    PerformerDataFormsEnum.INDIVIDUAL_ENTR_FORM,
    PerformerDataFormsEnum.PASSPORT_DATA,
    PerformerDataFormsEnum.PASSPORT_PHOTOS,
    PerformerDataFormsEnum.SIGNATURE,
  ];
  const LegalEntityForms = [
    PerformerDataFormsEnum.LEGAL_STATUS,
    // PerformerDataFormsEnum.GENERAL_DATA,
    PerformerDataFormsEnum.LEGAL_ENTITY_FORM,
    PerformerDataFormsEnum.ORGANIZATION_DIRECTOR_PASSPORT_FORM,
    PerformerDataFormsEnum.PASSPORT_PHOTOS,
    PerformerDataFormsEnum.SIGNATURE,
  ];
  const SelfemployedForms = [
    // ????
    PerformerDataFormsEnum.LEGAL_STATUS,
    PerformerDataFormsEnum.GENERAL_DATA,
  ];
  const NaturalPersonForms = [
    PerformerDataFormsEnum.LEGAL_STATUS,
    PerformerDataFormsEnum.GENERAL_DATA,
    PerformerDataFormsEnum.PASSPORT_DATA,
    PerformerDataFormsEnum.REGISTRATION_INN,
    PerformerDataFormsEnum.PASSPORT_PHOTOS,
    PerformerDataFormsEnum.SIGNATURE,
  ];
  const { t } = useTranslation("modals");
  return (
    <ModalWrapper>
      <ModalHeader styles="uppercase text-xl" title={t("personal-data")}>
        <LoginIcon className="relative h-7 w-7 ml-2" />
      </ModalHeader>
      <FormikStepper
        initialValues={{
          legalStatus: LegalStatusEnum.SELF_EMPLOYED,
          name: "",
          secondName: "",
          patronymicName: "",
          phone: "",
          email: "",
          country: "",
          region: "",
          city: "",
          passportFullName: "",
          passportSeries: "",
          passportNumber: "",
          passportIssuer: "",
          passportIssueDate: "",
          passportIssuerCode: "",
          INN: "",
          registrationAddress: "",
          passportMainPhoto: "",
          passportRegistrationPhoto: "",
          passportWithFacePhoto: "",
          signature: "",
          companyFullName: "",
          OGRN: "",
          KPP: "",
          legalAddress: "",
          companyPhone: "",
          bankName: "",
          settlementAccount: "",
          correspondentAccount: "",
          BIK: "",
          IPName: "",
          address: "",
          passportRegistrationAddress: "",
          passportActingUpon: "",
        }}
        enableReinitialize={true}
        onSubmit={async (values) => {
          // await sleep(3000);
          console.log("values", values);
        }}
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
                break;
              case LegalStatusEnum.LEGAL_PERSON:
                if (LegalEntityForms.includes(step.step)) {
                  return true;
                } else {
                  return false;
                }
                break;
              case LegalStatusEnum.NATURAL_PERSON:
                if (NaturalPersonForms.includes(step.step)) {
                  return true;
                } else {
                  return false;
                }
                break;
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
    </ModalWrapper>
  );
};

export default PerformerDataModal;

export type FormStepType =
  | {
      step: any;
      header: string;
      validationSchema: Yup.AnySchema<any, any, any>;
      component: JSX.Element;
    }
  | {
      step: any;
      header: string;
      component: JSX.Element;
      validationSchema?: undefined;
    };
