import { FieldProps } from 'formik';
import PhoneInputWithCountrySelect from 'react-phone-number-input';
import { isPossiblePhoneNumber } from 'react-phone-number-input';
import { E164Number } from 'libphonenumber-js/types';
import { getMapValueByString } from '../../../../utils/getMapValueByString';
import 'react-phone-number-input/style.css';
import clsx from 'clsx';
import { nanoid } from '@reduxjs/toolkit';
// import { useState } from 'react';

const CustomFormikPhoneField:
  | string
  | React.ComponentType<FieldProps & { label: string; disabled?: boolean }> = ({
  field, // { name, value, onChange, onBlur }
  form: { touched, errors, getFieldHelpers}, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
  label,
  disabled = false,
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
    // const error = isPossiblePhoneNumber(e) ? undefined : 'Неверный номер';
    // if (error) {
    //   setFieldError(field.name, error);
    // }
  };
  return (
    <div className="formField animate-fadein">
      <div className="inputWrapper">
        <label className="inputLabel">{label}</label>
        <div
          onBlur={() => {
            helpers.setTouched(true);
          }}
          className={clsx(
            'inputModal',
            { 'opacity-70 pointer-events-none': disabled },
            { 'border-iqRed border-2': touchedCheck && errorCheck },
            'inputContainer',
          )}
        >
          <PhoneInputWithCountrySelect
            name={field.name}
            international
            defaultCountry="RU"
            value={field.value}
            onChange={handleChange}
            countryCallingCodeEditable={false}
            id={`${nanoid()}`}
            disabled={disabled}
            error={
              field.value
                ? isPossiblePhoneNumber(field.value)
                  ? undefined
                  : 'Неверный номер'
                : null
            }
          />
        </div>
      </div>
      {touchedCheck && errorCheck && (
        <div className="error-field">{errorCheck}</div>
      )}
    </div>
  );
};

export default CustomFormikPhoneField;
