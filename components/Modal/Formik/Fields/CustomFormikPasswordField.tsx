import {
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
  LockClosedIcon,
  XIcon,
} from "@heroicons/react/outline";
import { FieldProps, useFormikContext } from "formik";
import { getMapValueByString } from "../../../../utils/getMapValueByString";

const CustomFormikPasswordField:
  | string
  | React.ComponentType<
      FieldProps & {
        label: string;
        showIndicator?: boolean;
        showPasswordFieldName?: string;
        hideControls?: boolean;
        disabled?: boolean;
      }
    > = ({
  field, // { name, value, onChange, onBlur }
  form: { touched, errors }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
  label,
  disabled = false,
  showPasswordFieldName,
  showIndicator = false,
  hideControls,
  ...props
}) => {
  const touchedCheck = getMapValueByString(touched, field.name);
  const errorCheck = getMapValueByString(errors, field.name);
  const { setFieldValue, values } = useFormikContext();
  const showPassword = values[showPasswordFieldName];
  const toggleShowPassword = () => {
    setFieldValue(showPasswordFieldName, !showPassword);
  };
  return (
    <div className="w-full relative flex flex-col items-start mb-3">
      <label className="text-sm mb-2">{label}</label>
      <div
        className={`${
          disabled ? "opacity-50 pointer-events-none" : ""
        } flex w-full h-10 bg-slate-50/50 rounded-sm ring-1 ring-slate-300/70 focus-within:ring-2 focus-within:ring-blue-600 justify-between relative items-center`}
      >
        <div className="w-[54px] border-r px-2 h-full flex items-center justify-center  shrink-0">
          <LockClosedIcon
            className={`h-6 p-[2px] pointer-events-none w-6 text-slate-400`}
          />
        </div>
        <input
          disabled={disabled}
          className="w-full  px-4 bg-inherit h-10 pr-9 md:pr-2 outline-none  transition-all"
          type={showPassword && !disabled ? "text" : "password"}
          {...field}
          {...props}
        />
        {showPasswordFieldName && !hideControls && (
          <div
            onClick={toggleShowPassword}
            className="w-[54px] cursor-pointer border-l px-2 h-full flex items-center justify-center  shrink-0"
          >
            {showPassword && (
              <EyeIcon
                className={`h-6 p-[2px] pointer-events-none w-6  text-slate-400`}
              />
            )}
            {!showPassword && (
              <EyeOffIcon
                className={`h-6 p-[2px] pointer-events-none w-6  text-slate-400`}
              />
            )}
          </div>
        )}
        {showIndicator && (
          <>
            {!errorCheck && touchedCheck && (
              <CheckIcon className="pointer-events-none hidden md:block absolute animate-fadein h-6 w-6 text-green-500 top-2 right-2 md:-right-10" />
            )}
            {errorCheck && touchedCheck && (
              <XIcon className="pointer-events-none hidden md:block absolute animate-fadein h-6 w-6 text-red-500 top-2 right-2 md:-right-10" />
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

export default CustomFormikPasswordField;
