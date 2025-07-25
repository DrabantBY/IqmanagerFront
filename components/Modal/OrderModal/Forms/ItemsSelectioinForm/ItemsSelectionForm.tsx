import { Field } from 'formik';

import CustomFormikInputField from '../../../Formik/Fields/CustomFormikInputField';

const ItemsSelectionForm = () => {
  return (
    <>
      <Field
        name="items.numItems"
        label="Количество товара"
        component={CustomFormikInputField}
      />
    </>
  );
};

export default ItemsSelectionForm;
