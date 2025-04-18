import { Field } from "formik";
import CustomFormikInputField from "../../../../../../Modal/Formik/Fields/CustomFormikInputField";

export const TimeSelection = () => {

  return (
    <div className="flex flex-col w-[300px]">
      <h3 className="text w-full mb-3">Время:</h3>
      <div className="flex gap-x-2">
        <Field
          name={'timeStart'}
          type="time"
          step="1800"
          component={CustomFormikInputField}
          label={'C:'}
          style={{ width: '100%', backgroundColor: '#F5F2F2' }}
        />
        <Field
          name={'timeEnd'}
          type="time"
          step="1800"
          component={CustomFormikInputField}
          label={'По:'}
          style={{ width: '100%', backgroundColor: '#F5F2F2' }}
        />
      </div>
    </div>
  );
};
