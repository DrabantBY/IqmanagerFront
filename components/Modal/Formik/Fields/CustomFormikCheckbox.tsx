// import { CheckIcon } from '@heroicons/react/outline';
import { FieldProps } from 'formik';
import Link from 'next/link';
import { getMapValueByString } from '../../../../utils/getMapValueByString';


const CustomFormikCheckbox:
  | string
  | React.ComponentType<FieldProps & { label: string, href?: string }> = ({
  field, // { name, value, onChange, onBlur }
  form: { touched, errors, getFieldHelpers }, // also values, setXXXX, handleXXXX, dirty, isValid, status, etc.
    label,
    href,
  ...props
}) => {
  const touchedCheck = getMapValueByString(touched, field.name);
  const errorCheck = getMapValueByString(errors, field.name);
  const helpers = getFieldHelpers(field.name);
    return (
      <div className="w-full relative flex flex-col items-start mb-[18px]">
        <div
          onClick={() => {
            helpers.setValue(!field.value);
          }}
          className="flex items-center cursor-pointer"
        >
          <div className="transition-all h-4 w-4 border-4 border-iqGray bg-transparent flex justify-center items-center shrink-0 mt-1 rounded-[4px] overflow-hidden">
            {field.value === true && (
              <div className="bg-iqGradient h-2 w-2 rounded-[2px] animate-popup"></div>
              // <CheckIcon className="h-full w-full animate-popup" />
            )}
          </div>
          <input
            className="float-left mt-1 opacity-0 scale-0"
            type="checkbox"
            {...field}
            {...props}
            style={{ border: 'none', outline: 'none', opacity: 0, scale: 0 }}
          />
          <label className="text-sm ml-2 text-justify cursor-pointer">
            {label}
            {href && (
              <>
                <Link href={'/privacy-policy'} target="_blank">
                  <a className="text-indigo-500 font-bold">
                    Политикой конфиденциальности 
                  </a>
                </Link>{' '}
                 и даю согласие на обработку моих персональных данных
              </>
            )}
          </label>
        </div>
        {touchedCheck && errorCheck && (
          <div className="error-field">{errorCheck}</div>
        )}
      </div>
    );
};

export default CustomFormikCheckbox;
