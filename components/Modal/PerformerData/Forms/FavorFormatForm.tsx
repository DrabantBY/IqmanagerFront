import * as Yup from 'yup';
import { useRouter } from 'next/router';
import { useGetAllCategoriesQuery } from '../../../../store/api/categoriesApi';
import { LocalesEnum } from '../../LanguageAndLocation/LanguageSelection';
import { useMemo } from 'react';
import {
  FormStepType,
  PerformerDataFormsEnum,
} from '../model/types/performerDataTypes';
import { FormikSelect } from '../../Formik/Fields/FormikSelect/FormikSelect';

interface FavorFormatFormProps {
  className?: string;
  debug?: boolean;
}

const FavorFormatForm = ({ debug = false }: FavorFormatFormProps) => {
  const router = useRouter();
  const entries = useGetAllCategoriesQuery({
    lg: router.locale as LocalesEnum,
  });

  const options = useMemo(() => {
    if (entries.data) {
      return entries.data.map((item) => {
        return {
          value: item.categoryNames,
          label: item.categoryNames,
        };
      });
    }
  }, [entries]);

  const normalSchema = Yup.object().shape({
    activities: Yup.string(),
  });

  const debugSchema = Yup.object().shape({
    activities: Yup.string(),
  });

  const component = (
    <>
      <div className="formField">
        <FormikSelect
          label="Выберите формат"
          name="activities"
          options={options}
        />
      </div>
    </>
  );

  const data: FormStepType = {
    component,
    header: 'Формат',
    step: PerformerDataFormsEnum.FAVOR_FORMAT,
    validationSchema: debug ? debugSchema : normalSchema,
  };
  return data;
};
export default FavorFormatForm;
