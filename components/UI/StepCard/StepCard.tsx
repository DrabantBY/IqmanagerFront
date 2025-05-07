import clsx from 'clsx';

export interface Step {
  number: number;
  title: string;
  description: string;
  className?: string;
}

export const StepCard = ({ step }: { step: Step }) => (
  <div
    className={clsx(
      'relative w-full p-0 md:p-4 rounded-lg border border-white/10 flex gap-2 md:gap-4 items-start',
      step.className,
    )}
  >
    <div className="shrink-0 rounded-full w-[30px] h-[30px] md:w-[90px] md:h-[90px] text-[20px] md:text-[55px] flex items-center justify-center font-bold bg-iqLightBlueColor text-iqBlueColor">
      {step.number}
    </div>
    <div className="flex-1 text-iqBlueColor">
      <h3 className="font-bold text-[16px] md:text-[35px]">{step.title}</h3>
      <p className="font-normal text-[14px] md:text-[33px]">
        {step.description}
      </p>
    </div>
    <div className="absolute top-0 right-0 md:top-[10px] md:right-[10px] rounded-full w-6 h-6 flex items-center justify-center font-bold bg-iqLightBlueColor text-iqBlueColor">
      i
    </div>
  </div>
);
