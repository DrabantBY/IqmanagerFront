import { CheckIcon, XIcon } from "@heroicons/react/solid";
import { FieldProps } from "formik";
import { getMapValueByString } from "../../../../utils/getMapValueByString";

const CustomFormikInputField:
  | string
  | React.ComponentType<
      FieldProps & { label: string; showIndicator?: boolean; maxLen?: number }
    > = ({
  field, // { name, value, onChange, onBlur }
  form: { touched, errors }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
  label,
  showIndicator = false,
  maxLen = 1000,
  ...props
}) => {
  const touchedCheck = getMapValueByString(touched, field.name);
  const errorCheck = getMapValueByString(errors, field.name);
  return (
    <div className="w-full relative flex flex-col items-start mb-3">
      <label className="text-sm mb-2">{label}</label>
      <div className="flex w-full justify-between relative items-center">
        <input
          className="w-full h-10 bg-slate-50 px-2 pr-9 md:pr-2 rounded outline-none ring-1 ring-slate-300/70 focus:ring-2 focus:ring-blue-600 transition-all"
          type="text"
          maxLength={maxLen}
          {...field}
          {...props}
        />
        {showIndicator && (
          <>
            {!errorCheck && touchedCheck && (
              <CheckIcon className=" absolute animate-fadein h-6 w-6 text-green-500 top-2 right-2 md:-right-10" />
            )}
            {errorCheck && touchedCheck && (
              <XIcon className=" absolute animate-fadein h-6 w-6 text-red-500 top-2 right-2 md:-right-10" />
            )}
          </>
        )}
      </div>

      {touchedCheck && errorCheck && (
        <div className="error text-left animate-fadein w-full h-auto my-1 text-sm text-red-700">
          {errorCheck}
        </div>
      )}
    </div>
  );
};

export default CustomFormikInputField;
