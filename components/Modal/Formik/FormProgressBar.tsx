import React, { Fragment } from "react";
interface Props {
  numSteps: number;
  currentStep: number;
}

const FormProgressBar = ({ currentStep, numSteps }: Props) => {
  const sections = Array.from(Array(numSteps));

  return (
    <div className="flex relative justify-center items-center w-auto mb-10 ">
      {sections.map((_, index) => (
        <Fragment key={`section-${index}`}>
          {index > 0 && (
            <div
              className={`${
                sections.length < 4
                  ? "w-full md:w-auto md:min-w-[110px]"
                  : sections.length < 5
                  ? "w-full md:w-auto md:min-w-[80px]"
                  : "w-full"
              } z-0 h-2 ${
                index < currentStep + 1
                  ? "bg-indigo-400 scale-x-125"
                  : "bg-slate-300 scale-x-125"
              }`}
            />
          )}
          <span
            className={`h-6 w-6 sm:h-7 sm:w-7 shrink-0 z-10 rounded-full overflow-hidden   ${
              index < currentStep
                ? "bg-indigo-400 ring-[12px] ring-transparent"
                : index === currentStep
                ? "bg-green-400  ring-[12px] ring-green-300/50"
                : "bg-slate-300 ring-[12px] ring-transparent"
            }`}
          >
            <span className="flex select-none h-full w-full items-center justify-center text-white font-semibold text-xs sm:text-sm">
              {index + 1}
            </span>
          </span>
        </Fragment>
      ))}
    </div>
  );
};

export default FormProgressBar;
