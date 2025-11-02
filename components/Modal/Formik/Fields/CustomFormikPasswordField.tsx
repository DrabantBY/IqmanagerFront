import EyeOnIcon from 'public/assets/svg/eye-on.svg';
import EyeOffIcon from 'public/assets/svg/eye-off.svg';
import CloseIcon from 'public/assets/svg/close.svg';
import CheckIcon from 'public/assets/svg/check.svg';

import clsx from 'clsx';
import { FieldProps, useFormikContext } from 'formik';
import { getMapValueByString } from '../../../../utils/getMapValueByString';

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
  const { setFieldValue, values } = useFormikContext<Record<string, any>>();
  const showPassword = showPasswordFieldName
    ? values[showPasswordFieldName]
    : false;
  const toggleShowPassword = () => {
    if (showPasswordFieldName) {
      setFieldValue(showPasswordFieldName, !showPassword);
    }
  };

  return (
    <div className="formField">
      <div className="inputWrapper">
        <label className="inputLabel">{label}</label>
        <div
          className={clsx(
            'inputModal',
            { 'opacity-70 pointer-events-none': disabled },
            { 'border-iqRed border-2': touchedCheck && errorCheck },
            'inputContainer',
            'flex justify-between relative',
          )}
        >
          <input
            data-id="password-input"
            disabled={disabled}
            className="inputField"
            style={{
              width: '100%',
              paddingRight: '8px',
              paddingLeft: '8px',
              outline: 'none',
              borderRadius: '10px',
              backgroundColor: '#F5F2F2',
            }}
            type={showPassword && !disabled ? 'text' : 'password'}
            {...field}
            {...props}
          />
          {showPasswordFieldName && !hideControls && (
            <div
              onClick={toggleShowPassword}
              className="w-[54px] cursor-pointer border-l px-2 h-full flex items-center justify-center shrink-0"
            >
              {showPassword && (
                <EyeOnIcon className="h-6 p-[2px] pointer-events-none w-6  text-slate-400" />
              )}
              {!showPassword && (
                <EyeOffIcon className="h-6 p-[2px] pointer-events-none w-6  text-slate-400" />
              )}
            </div>
          )}
          {showIndicator && (
            <>
              {!errorCheck && touchedCheck && (
                <CheckIcon className="pointer-events-none hidden md:block absolute animate-fadein h-6 w-6 text-green-500 top-2 right-2 md:-right-10" />
              )}
              {errorCheck && touchedCheck && (
                <CloseIcon className="pointer-events-none hidden md:block absolute animate-fadein h-6 w-6 text-red-500 top-2 right-2 md:-right-10" />
              )}
            </>
          )}
        </div>
      </div>
      {touchedCheck && errorCheck && (
        <div className="error-field">{errorCheck}</div>
      )}
    </div>
  );
};

export default CustomFormikPasswordField;
