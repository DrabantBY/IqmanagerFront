import { useRouter } from 'next/router';
import Button from '../../../../UI/Buttons/Button';

export const HeroSection = () => {
  const { push } = useRouter();
  return (
    <section className="xl:pt-[100px] md:pt-[80px] sm:pt-[48px] lg:pb-[100px] md:pb-[80px] sm:pb-[48px]">
      <div className="hero__container">
        <div className="flex flex-col items-center justify-center xl:gap-y-[48px] md:gap-y-[38px] sm:gap-y-[18px]">
          <h1 className="bigTitle mx-auto text-center xl:max-w-[678px] md:max-w-[546px] sm:max-w-[246px]">
            Все для организации праздников
          </h1>
          <h3 className="subtitle text-center">На одном портале</h3>
          <Button
            type="button"
            style="PRIMARY"
            title="В каталог"
            onClick={() => push('/categories')}
          />
        </div>
      </div>
    </section>
  );
};
