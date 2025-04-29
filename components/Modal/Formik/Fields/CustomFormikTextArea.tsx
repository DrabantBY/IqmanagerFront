import { FieldProps } from 'formik';
import { getMapValueByString } from '../../../../utils/getMapValueByString';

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
      <div className="textArea">
        <textarea
          placeholder={placeholder}
          className="textArea"
          rows={5}
          style={{
            width: '100%',
            paddingBottom: '4px',
            paddingTop: '4px',
            paddingLeft: '8px',
            paddingRight: '8px',
            outline: 'none',
          }}
          {...field}
          {...props}
        />
      </div>
      {touchedCheck && errorCheck && (
        <div className="error text-left animate-fadein w-full h-auto my-1 text-sm text-red-700">
          {errorCheck}
        </div>
      )}
    </div>
  );
};

export default CustomFormikTextArea;
