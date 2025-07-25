import { Field } from 'formik';

import CustomFormikInputField from '../../../Formik/Fields/CustomFormikInputField';

const PeopleSelectionForm = () => {
  return (
    <>
      <Field
        name="people.numPeople"
        label="Количество человек"
        component={CustomFormikInputField}
      />
    </>
  );
};

export default PeopleSelectionForm;
