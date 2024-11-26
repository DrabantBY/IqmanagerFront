import { FieldProps } from "formik";
import PhoneInputWithCountrySelect from "react-phone-number-input";
import { E164Number } from "libphonenumber-js/types";
import { getMapValueByString } from "../../../../utils/getMapValueByString";
import "react-phone-number-input/style.css";

const CustomFormikPhoneField:
  | string
  | React.ComponentType<FieldProps & { label: string; disabled?: boolean }> = ({
  field, // { name, value, onChange, onBlur }
  form: { touched, errors, getFieldHelpers }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
  label,
  disabled = false,
  ...props
}) => {
  const touchedCheck = getMapValueByString(touched, field.name);
  const errorCheck = getMapValueByString(errors, field.name);
  const helpers = getFieldHelpers(field.name);
  const handleChange = (e: E164Number) => {
    if (!e) {
      return;
    }
    helpers.setTouched(true);
    helpers.setValue(e);
  };
  return (
    <div className={`w-full relative flex flex-col items-start mb-3 `}>
      <label className="text-sm mb-2">{label}</label>

      <div
        onBlur={() => {
          helpers.setTouched(true);
        }}
        className={`${
          disabled ? "opacity-50 pointer-events-none" : ""
        } w-full px-2 overflow-hidden bg-slate-50 h-10 rounded-sm outline-none ring-slate-300/70 ring-1 focus-within:ring-2 focus-within:ring-blue-600 transition-all`}
      >
        <PhoneInputWithCountrySelect
          name={field.name}
          international
          defaultCountry="RU"
          onChange={handleChange}
          className={`h-full overflow-hidden bg-slate-50 w-full outline-none focus:outline-none`}
          countryCallingCodeEditable={false}
          id="phone"
          disabled={disabled}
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

export default CustomFormikPhoneField;
