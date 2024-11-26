import Image from 'next/image';
import Link from 'next/link';

export const SocialsSection = () => {
  return (
    <section className="lg:mb-[189px] md:mb-[109px] sm:mb-[48px]">
      <div className="partners__container xl:pt-[48px] md:pt-[38px] sm:pt-[24px] md:rounded-iqXL sm:rounded-iqM bg-iqGradient">
        <h2 className="bigTitle mx-auto xl:mb-[48px] md:mb-[38px] sm:mb-6 text-center xl:max-w-[872px] lg:max-w-[680px] md:max-w-[720px] sm:max-w-[320px]">
          Полезно подписаться на наши соцсети
        </h2>
        <h3 className="subtitle text-white mx-auto text-center xl:mb-[148px] lg:mb-[141px] md:mb-[107x] sm:mb-[48px]">
          Чтобы оставаться в курсе новостей
        </h3>
        <div className="flex items-end 2xl:pl-6 2xl:pr-[131px] sm:px-6 xl:gap-x-[204px] lg:gap-x-[257px] md:gap-x-[62px] sm:gap-x-[52px]">
          <div className="flex items-center justify-between w-1/2 relative">
            <Link href="https://www.tiktok.com/@iqmanager" target={'_blank'}>
              <a
                target="_blank"
                className="hover:scale-105 transition-transform"
              >
                <Image
                  src="/assets/redesigned/socialsSection/tiktok.svg"
                  alt="tiktok logo"
                  width={200}
                  height={200}
                  className="xl:w-[200px] xl:h-[200px] md:w-[150px] md:h-[150px] sm:w-[60px] sm:h-[60px] shrink-0"
                />
              </a>
            </Link>
            <Link
              href="https://www.youtube.com/channel/UCd1xferOKdSYP4o0CNYwA-A"
              target={'_blank'}
            >
              <a
                target="_blank"
                className="hover:scale-105 transition-transform"
              >
                <Image
                  src="/assets/redesigned/socialsSection/youtube.svg"
                  alt="youtube logo"
                  width={200}
                  height={200}
                  className="xl:w-[200px] xl:h-[200px] md:w-[150px] md:h-[150px] sm:w-[60px] sm:h-[60px] shrink-0"
                />
              </a>
            </Link>
          </div>
          <div className="flex items-center justify-center w-1/2 relative">
            <Link href="https://vk.com/public170148837" target={'_blank'}>
              <a
                target="_blank"
                className="hover:scale-105 transition-transform"
              >
                <Image
                  src="/assets/redesigned/socialsSection/vk.svg"
                  alt="vk logo"
                  width={200}
                  height={200}
                  className="xl:w-[200px] xl:h-[200px] md:w-[150px] md:h-[150px] sm:w-[60px] sm:h-[60px] shrink-0"
                />
              </a>
            </Link>
            <Link href="https://ok.ru/profile/592150564882" target={'_blank'}>
              <a
                target="_blank"
                className="hover:scale-105 transition-transform"
              >
                <Image
                  src="/assets/redesigned/socialsSection/ok.svg"
                  alt="ok logo"
                  width={200}
                  height={200}
                  className="xl:w-[200px] xl:h-[200px] md:w-[150px] md:h-[150px] sm:w-[60px] sm:h-[60px] shrink-0"
                />
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
