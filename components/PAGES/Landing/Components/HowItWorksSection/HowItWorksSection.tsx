import { StepCard } from '../../../../UI/StepCard/StepCard';

const steps = [
  {
    number: 1,
    title: 'Выбираешь услугу',
    description:
      'В каталоге выбираете то, что актуально для вас и добавляете в корзину',
  },
  {
    number: 2,
    title: 'Смотришь расписание',
    description:
      'После выбора артиста будет доступно его расписание. Выбираете свободное окно',
  },
  {
    number: 3,
    title: 'Заключаешь договор',
    description:
      'Все просто и прозрачно. Договор заключается онлайн, быстро и удобно. Вы заполняете анкету — мы присылаем договор.',
  },
];

export const HowItWorksSection = () => {
  return (
    <section
      id="howItWorks"
      className="xl:py-[100px] md:py-[80px] sm:py-[48px] font-interTight text-iqBlueColor"
    >
      <div className="flex justify-center items-center md:px-[30px] lg:px-[40px] xl:px-[50px]">
        <div className="relative flex flex-col xl:gap-y-[48px] md:gap-y-[38px] sm:gap-y-[24px] bg-iqSectionBgColor w-[100vw] md:w-[90vw] md:rounded-iqL p-[30px] overflow-hidden max-w-[1400px]">
          <div
            className="
              hidden md:block
              absolute top-0 right-0 h-full w-full pointer-events-none
              bg-[url('/assets/redesigned/howItWorks/howItWorks-bg.svg')]
              bg-no-repeat bg-right-top bg-[auto_100%]
            "
          ></div>

          <h2 className="text-[30px] md:text-[50px] font-bold z-10">
            Как это работает?
          </h2>
          <div className="flex flex-col items-center gap-2 w-full z-10">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="w-full flex flex-col items-start"
              >
                <StepCard step={step} />
                {index !== steps.length - 1 && (
                  <div className="w-full h-[1px] md:h-[2px] bg-iqLightBlueColor my-[10px] md:my-[24px] rounded-full"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
