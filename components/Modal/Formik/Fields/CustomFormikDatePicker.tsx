import { FieldProps } from "formik";
import { getMapValueByString } from "../../../../utils/getMapValueByString";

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
    <div className="w-full relative flex flex-col items-start mb-3">
      <label className="text-sm mb-2">{label}</label>

      <input
        className="w-full px-2 bg-slate-50 h-10 text-center outline-none ring-1 rounded ring-slate-300/70 focus:ring-2 focus:ring-blue-500"
        type="date"
        {...field}
        {...props}
      />

      {touchedCheck && errorCheck && (
        <div className="error text-left animate-fadein w-full h-auto my-1 text-sm text-red-700">
          {errorCheck}
        </div>
      )}
    </div>
  );
};

export default CustomFormikDatePicker;
