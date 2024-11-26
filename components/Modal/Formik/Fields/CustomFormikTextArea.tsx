import { FieldProps } from "formik";
import { getMapValueByString } from "../../../../utils/getMapValueByString";

const CustomFormikTextArea:
  | string
  | React.ComponentType<
      FieldProps & { label: string; placeholder?: string }
    > = ({
  field, // { name, value, onChange, onBlur }
  form: { touched, errors }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
  label,
  placeholder,
  ...props
}) => {
  const touchedCheck = getMapValueByString(touched, field.name);
  const errorCheck = getMapValueByString(errors, field.name);
  return (
    <div className="w-full relative flex flex-col items-start mb-3">
      <label className="text-sm mb-2">{label}</label>
      <textarea
        placeholder={placeholder}
        className="w-full py-2 placeholder:text-sm bg-slate-50 px-2 rounded outline-none ring-1 ring-slate-300/70 focus:ring-2 focus:ring-blue-600 transition-all"
        rows={5}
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

export default CustomFormikTextArea;
