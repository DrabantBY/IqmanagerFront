import { FieldProps } from 'formik';
import { getMapValueByString } from '../../../../utils/getMapValueByString';

const CustomFormikDatePicker:
  | string
  | React.ComponentType<FieldProps & { label: string }> = ({
  field, // { name, value, onChange, onBlur }
  form: { touched, errors }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
  label,
  ...props
}) => {
  const touchedCheck = getMapValueByString(touched, field.name);
  const errorCheck = getMapValueByString(errors, field.name);
  return (
    <div className="formField">
      <div className="inputWrapper justify-normal">
        <label className="inputLabel w-[40%]">{label}</label>
        <input
          // style={{ backgroundColor: '#2E1D50' }}
          id="CALENDAR"
          className="dateInput"
          type="date"
          {...field}
          {...props}
        />

        {touchedCheck && errorCheck && (
          <div className="error-field">{errorCheck}</div>
        )}
      </div>
    </div>
  );
};

export default CustomFormikDatePicker;
