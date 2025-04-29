import { Field } from 'formik';
import CustomFormikInputField from '../../../../../../Modal/Formik/Fields/CustomFormikInputField';

export const PriceChange = () => {
  return (
    <div className="flex gap-x-2 w-[320px] flex-col">
      <h3 className="text">Скидка/наценка:</h3>
      <Field
        name={'priceUp'}
        type="number"
        component={CustomFormikInputField}
        inputWidth={'30%'}
        labelWidth={'65%'}
        label={'Увеличить все цены на (%):'}
      />
      <Field
        name={'priceDown'}
        type="number"
        inputWidth={'30%'}
        labelWidth={'65%'}
        component={CustomFormikInputField}
        label={'Уменьшить все цены на (%):'}
      />
    </div>
  );
};
