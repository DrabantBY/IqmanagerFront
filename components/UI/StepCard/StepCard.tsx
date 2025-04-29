import clsx from 'clsx';


export interface Step {
  number: number;
  title: string;
  description: string;
  className?: string;
}


export const StepCard = ({ step }: { step: Step }) => (
  <div className={clsx("relative w-full p-4 rounded-lg border border-white/10 flex gap-4 items-start", step.className)}>
  <div className="shrink-0 rounded-full w-[90px] h-[90px] text-[55px] flex items-center justify-center font-bold bg-iqLightBlueColor text-iqBlueColor">
    {step.number}
  </div>
  <div className="flex-1 text-iqBlueColor">
    <h3 className="font-semibold text-[35px]">{step.title}</h3>
    <p className="font-normal text-[33px]">{step.description}</p>
  </div>
  <div className="absolute top-[10px] right-[10px] rounded-full w-6 h-6 flex items-center justify-center font-bold bg-iqLightBlueColor text-iqBlueColor">
    i
  </div>
</div>

);


