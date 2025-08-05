import { useState, useRef } from 'react';
import Image from 'next/image';
import fallbackBase64Img from 'utils/fallbackBase64Img';
import { CLIENTS } from 'consts/clients';

interface ClientGridProps {
  title: string;
  data: typeof CLIENTS;
  cardsAmount?: number;
  isLinkActive?: boolean;
}

const DEFAULT_CARDS_AMOUNT = 12;

export const LogosGrid = ({
  title,
  data,
  cardsAmount = DEFAULT_CARDS_AMOUNT,
  isLinkActive = false,
}: ClientGridProps) => {
  const [showAll, setShowAll] = useState(false);

  const ref = useRef<HTMLDivElement | null>(null);

  const toggleShowAll = () => {
    setShowAll((prev) => !prev);

    ref.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const displayedLogos = showAll ? data : data.slice(0, cardsAmount);

  return (
    <section
      ref={ref}
      className="max-w-[1000px] mx-auto py-[36px] px-[20px] mb-[40px] md:mb-[120px] text-white bg-iqLightBlueColor rounded-iqL"
    >
      <h2 className="font-bold text-[30px] md:text-[50px] text-center mb-[20px]">
        {title}
      </h2>

      <div className="flex flex-wrap justify-center gap-[15px] mb-[30px]">
        {displayedLogos.map((client, index) => (
          <a
            key={index}
            href={client.link}
            target="_blank"
            className="w-[136px] h-[53px] xl:w-[230px] xl:h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[10px]"
          >
            <Image
              src={client.img}
              alt={client.altText}
              width={144}
              height={22}
              placeholder="blur"
              blurDataURL={fallbackBase64Img}
              className="max-w-[90%] max-h-[90%]"
            />
          </a>
        ))}
      </div>

      {data.length > cardsAmount ? (
        <button
          type="button"
          onClick={toggleShowAll}
          className="min-w-[170px] h-[40px] px-4 mx-auto flex justify-center items-center bg-iqBlueColor rounded-iqM text-[20px] font-medium"
        >
          {showAll ? 'скрыть' : 'смотреть все'}
        </button>
      ) : null}
    </section>
  );
};
