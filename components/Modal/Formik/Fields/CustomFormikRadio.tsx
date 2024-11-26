import { CheckIcon } from "@heroicons/react/outline";
import { Field, useField } from "formik";
import { useEffect } from "react";

const CustomFormikRadio = (props: {
  name: string;
  label: string;
  options: {
    [key: string]: string;
  };
  default?: string;
  onSelect?: (any?: any) => any;
}) => {
  const [value, , helpers] = useField(props.name);
  const optionsArray = Object.keys(props.options);

  useEffect(() => {
    if (props.default && !value.value) {
      helpers.setValue(props.default);
    }
  }, [helpers, props.default, value.value]);

  return (
    <div className="flex flex-col w-full" role="group">
      {optionsArray.map((option) => {
        const selected: boolean = value.value === option;
        return (
          <label
            className={`${
              selected ? "border-indigo-500" : ""
            } border-2 text-sm transition-colors cursor-pointer py-4 px-6 mb-3 last:mb-0 flex justify-between items-center rounded-lg`}
            key={`radio option ${option}`}
            onClick={() => props.onSelect(option)}
          >
            <Field
              className={`opacity-0 scale-0`}
              type="radio"
              name={props.name}
              value={option}
            />
            {props.options[option]}
            <div
              className={`h-7 w-7 ml-4 shrink-0 rounded-full ${
                selected ? "bg-indigo-500 text-white" : "bg-slate-200/70"
              } transition-colors overflow-hidden`}
            >
              {selected && (
                <CheckIcon className="h-full w-full p-1 animate-popup" />
              )}
            </div>
          </label>
        );
      })}
      {/* {value.value} */}
    </div>
  );
};

export default CustomFormikRadio;
