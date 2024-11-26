import { CheckIcon } from "@heroicons/react/outline";
import { FieldProps } from "formik";
import { getMapValueByString } from "../../../../utils/getMapValueByString";

const CustomFormikCheckbox:
  | string
  | React.ComponentType<FieldProps & { label: string }> = ({
  field, // { name, value, onChange, onBlur }
  form: { touched, errors, getFieldHelpers }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
  label,
  ...props
}) => {
  const touchedCheck = getMapValueByString(touched, field.name);
  const errorCheck = getMapValueByString(errors, field.name);
  const helpers = getFieldHelpers(field.name);
  return (
    <div className="w-full relative flex flex-col items-start mb-3">
      <div
        onClick={() => {
          helpers.setValue(!field.value);
        }}
        className="flex items-start cursor-pointer"
      >
        <div
          className={`${
            field.value === true
              ? "bg-indigo-500 text-white border-indigo-500"
              : ""
          } transition-colors h-6 w-6 border shrink-0 mt-1 rounded overflow-hidden`}
        >
          {field.value === true && (
            <CheckIcon className="h-full w-full animate-popup" />
          )}
        </div>
        <input
          className="float-left mt-1 opacity-0 scale-0"
          type="checkbox"
          {...field}
          {...props}
        />
        <label className="text-sm ml-2 text-left cursor-pointer">{label}</label>
      </div>

      {touchedCheck && errorCheck && (
        <div className="error text-left animate-fadein w-full h-auto my-1 text-sm text-red-700">
          {errorCheck}
        </div>
      )}
    </div>
  );
};

export default CustomFormikCheckbox;
