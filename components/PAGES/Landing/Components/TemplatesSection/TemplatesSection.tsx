import Link from 'next/link';
import { StepCard } from '../../../../UI/StepCard/StepCard';
import Image from 'next/image';

const buttons = [
  {
    id: 1,
    title: 'звезды',
    href: '/#',
  },
  {
    id: 2,
    title: 'ди-джеи',
    href: '/#',
  },
  {
    id: 3,
    title: 'музыканты',
    href: '/#',
  },
  {
    id: 4,
    title: 'шоумены',
    href: '/#',
  },
  {
    id: 5,
    title: 'ведущие',
    href: '/#',
  },
  {
    id: 6,
    title: 'кейтеринг',
    href: '/#',
  },
];

export const TemplatesSection = () => {
  return (
    <section
      className="templates__container font-interTight text-white flex gap-[13px] mt-[20px]"
    >
      <div className='relative bg-iqBlueColor w-[530px] h-[450px] rounded-iqL overflow-hidden'>
        <Image
          src={'/assets/redesigned/templates/patterns.svg'}
          alt={'patterns'}
          fill
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className='bg-iqBlueColor w-[530px] h-450px] rounded-iqL p-[30px]'>
      <p className='font-medium text-[33px]'>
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
            className='ml-2 bg-iqAccentColor text-iqBlueColor w-[83px] h-[40px] inline-flex justify-center items-center rounded-iqXL py-[1px] px-[10px]'
          >
            тут
          </button>.
        </p>
      </div>
      <div className='flex flex-col gap-[16px] font-medium text-[33px] text-iqBlueColor'>
        {buttons.map((button) => {
          return (
            <Link 
              key={button.id}
              href={button.href}
              className='bg-iqAccentColor text-iqBlueColor text-center rounded-iqXL w-[263px] h-[62px] flex items-center justify-center'
            >
            {button.title}
            </Link>
          )
        })}
        
      </div>
    </section>
  );
};
