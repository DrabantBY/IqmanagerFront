import clsx from 'clsx';
import React, { Fragment } from 'react';
interface Props {
  numSteps: number;
  currentStep: number;
}

const FormProgressBar = ({ currentStep, numSteps }: Props) => {
  const sections = Array.from(Array(numSteps));

  return (
    <div className="flex relative justify-center items-center w-auto mb-10">
      {sections.map((_, index) => (
        <Fragment key={`section-${index}`}>
          {index > 0 && (
            <div
              className={clsx(
                {
                  'bg-iqGradientColor scale-x-125': index < currentStep + 1,
                  'bg-slate-300 scale-x-125': !(index < currentStep + 1),
                  'w-full md:w-auto md:min-w-[110px]': sections.length < 4,
                  'w-full md:w-auto md:min-w-[80px]': sections.length === 4,
                  'w-full': !(sections.length < 4) && !(sections.length < 5),
                },
                'z-0 h-2',
              )}
            />
          )}
          <span
            className={clsx(
              {
                'bg-iqDarkGradientColor ring-[12px] ring-transparent':
                  index < currentStep,
                'bg-iqDarkGradientColor ring-[12px] ring-iqGradientColor/40':
                  index === currentStep,
                'bg-iqGray ring-[12px] ring-transparent':
                  index > currentStep,
              },
              'h-6 w-6 sm:h-7 sm:w-7 shrink-0 z-10 rounded-full overflow-hidden',
            )}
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
