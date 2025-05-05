import Link from 'next/link';
import { StepCard } from '../../../../UI/StepCard/StepCard';
import Image from 'next/image';
import clsx from 'clsx';

const buttons = [
  {
    id: 1,
    title: 'звезды',
    href: '#',
  },
  {
    id: 2,
    title: 'ди-джеи',
    href: '#',
  },
  {
    id: 3,
    title: 'музыканты',
    href: '#',
  },
  {
    id: 4,
    title: 'шоумены',
    href: '#',
  },
  {
    id: 5,
    title: 'ведущие',
    href: '#',
  },
  {
    id: 6,
    title: 'кейтеринг',
    href: '#',
  },
];

export const TemplatesSection = () => {
  return (
    <section
      className="templates__container font-interTight text-white flex flex-col md:flex-row justify-between gap-[20px] md:gap-[13px] mt-[20px]"
    >
      <div className='hidden lg:block relative bg-iqBlueColor w-full h-auto rounded-iqL overflow-hidden'>
        <Image
          src={'/assets/redesigned/templates/patterns.svg'}
          alt={'patterns'}
          fill
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className='bg-iqBlueColor w-auto h-auto md:w-[440px] lg:w-[530px] lg:h-[450px] rounded-iqL p-[30px] shrink-0'>
      <p className='font-medium text-[18px] md:text-[33px]'>
          IQ Manager — это умный конструктор мероприятий. 
          Мы помогаем  быстро и удобно связаться с профессионалами среды и организовать событие на любой вкус! 
          Как это сделать? Смотри
          <button
              onClick={() => {
                const target = document.getElementById('howItWorks');
                if (target) {
                  target.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="ml-2 w-[46px] h-[25px] md:w-[83px] md:h-[40px] inline-flex justify-center items-center rounded-iqXL py-[1px] px-[10px] 
                        bg-iqAccentColor text-iqBlueColor 
                        hover:bg-iqLightBlueColor hover:text-white 
                        transition-colors duration-300"
            >
              тут
            </button>
        </p>
      </div>
      <div
          className="
          grid gap-x-[12px] gap-y-[16px] justify-between
          [grid-template-columns:repeat(auto-fit,minmax(160px,1fr))]
          font-medium text-[20px] md:text-[33px] text-iqBlueColor
          md:flex md:flex-col md:gap-[16px]
        "
      >
        {buttons.map((button, index) => (
          <Link
            key={button.id}
            href={button.href}
            className={clsx(
              'bg-iqAccentColor text-iqBlueColor hover:bg-iqBlueColor hover:text-iqAccentColor',
              'text-center rounded-iqXL w-[167px] h-[35px] md:w-[263px] md:h-[62px]',
              'flex items-center justify-center justify-self-center',
              'transition-colors duration-300'
            )}
            
          >
            {button.title}
          </Link>
        ))}
      </div>
    </section>
  );
};
