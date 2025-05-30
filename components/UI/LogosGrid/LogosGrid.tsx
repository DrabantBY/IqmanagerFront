import { useState, useRef } from 'react';
import Image from 'next/image';
import clsx from 'clsx';
import fallbackBase64Img from 'utils/fallbackBase64Img';
import { CLIENTS } from 'consts/clients';

interface ClientGridProps {
  title: string;
  data: typeof CLIENTS;
  cardsAmount?: number;
  isLinkActive?: boolean;
}

const DEFAULT_CARDS_AMOUNT = 12;

const LogosGrid: React.FC<ClientGridProps> = ({ title, data, cardsAmount = DEFAULT_CARDS_AMOUNT, isLinkActive = false }) => {
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const toggleShowAll = () => {
    setShowAll((prev) => {
      const next = !prev;
      if (!next && sectionRef.current) {
        sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return next;
    });
  };

  const displayedLogos = showAll ? data : data.slice(0, cardsAmount);

  return (
    <section
      ref={sectionRef}
      className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px] w-full"
    >
      <div
        className="
          bg-iqLightBlueColor rounded-iqL
          w-full max-w-[1000px] mx-auto p-[36px]
          flex flex-col gap-[27px] items-center justify-center
        "
      >
        <h2 className="font-bold text-[30px] md:text-[50px] text-center text-white">
          {title}
        </h2>

        <div className="flex w-full justify-center">
          <div
            className="
              flex flex-wrap justify-center gap-[15px] mb-[30px]
            "
          >
            {displayedLogos.map((client, index) => (
              <a
                key={index}
                href={client.link}
                target="_blank"
                rel="noopener noreferrer"
                className={clsx(
                  'w-[136px] h-[53px] justify-self-center xl:w-[230px] xl:h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[20px]',
                  !isLinkActive && 'pointer-events-none cursor-default'
                )}
                >
                <Image
                  src={client.img}
                  alt={client.altText}
                  width={144}
                  height={22}
                  placeholder="blur"
                  blurDataURL={fallbackBase64Img}
                  className="object-contain max-w-[90%] max-h-[90%]"
                />
              </a>
            ))}
          </div>
        </div>

        {data.length > cardsAmount && (
          <button
            onClick={toggleShowAll}
            className={clsx(
              'w-[150px] h-[25px] lg:w-[206px] lg:h-[35px] cursor-pointer transition-all duration-200 bg-iqGreenColor hover:bg-iqBlueColor hover:text-iqAccentColor text-iqBlueColor flex justify-center items-center rounded-iqXL font-semibold'
            )}
          >
            {showAll ? 'скрыть' : 'смотреть все'}
          </button>
        )}

      </div>
    </section>
  );
};

export default LogosGrid;
