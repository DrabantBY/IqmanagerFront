import CheckIcon from 'public/assets/svg/check.svg';
import XIcon from 'public/assets/svg/close.svg';
import { FieldProps } from 'formik';
import { getMapValueByString } from '../../../../utils/getMapValueByString';
import clsx from 'clsx';
import 'tailwindcss/tailwind.css';

const CustomFormikInputField:
  | string
  | React.ComponentType<
      FieldProps & {
        label: string;
        showIndicator?: boolean;
        maxLen?: number;
        type?: string;
        inputWidth?: string;
        labelWidth?: string;
      }
    > = ({
  field, // { name, value, onChange, onBlur }
  form: { touched, errors }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
  label,
  showIndicator = false,
  maxLen = 1000,
  type = 'text',
  labelWidth,
  inputWidth,
  ...props
}) => {
  const touchedCheck = getMapValueByString(touched, field.name);
  const errorCheck = getMapValueByString(errors, field.name);
  return (
    <div className="formField">
      <div className="inputWrapper">
        <label
          className="inputLabel"
          style={{ maxWidth: labelWidth ?? undefined }}
        >
          {label}
        </label>

        <div
          className={clsx(
            'inputModal',
            { 'border-iqRed border-2': touchedCheck && errorCheck },
            'inputContainer',
            'flex justify-between relative',
          )}
          style={{ width: inputWidth ?? undefined }}
        >
          <input
            className="inputField"
            style={{
              width: '100%',
              paddingRight: '8px',
              paddingLeft: '8px',
              outline: 'none',
              borderRadius: '10px',
              backgroundColor: '#F5F2F2',
            }}
            type={type}
            maxLength={maxLen}
            {...field}
            {...props}
            // style={{ boxSizing: "border-box" }}
          />
          {showIndicator && (
            <>
              {!errorCheck && touchedCheck && (
                <CheckIcon className="absolute animate-fadein h-6 w-6 text-iqGreen top-2 sm:right-[-24px]" />
              )}
              {errorCheck && touchedCheck && (
                <XIcon className="absolute animate-fadein h-6 w-6 text-iqRed top-2 sm:right-[-24px]" />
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

export default CustomFormikInputField;
