import clsx from 'clsx';
import Image from 'next/image';

export const ParnersSection = () => {
  return (
    <section className={clsx('xl:py-[100px] md:py-[80px] sm:py-[48px] font-interTight text-white')}>
      <div className="partners__container flex justify-center items-center">
        <div className="flex flex-col xl:gap-y-[48px] md:gap-y-[38px] sm:gap-y-[24px] bg-iqLightBlueColor w-[70vw] rounded-iqL p-[30px]">
          {/* <h2 className="title mx-auto text-center xl:max-w-[872px] lg:max-w-[680px] md:max-w-[720px] sm:max-w-[320px]">
            Наши партнеры
          </h2>
          <div className="flex items-center justify-center xl:gap-x-6 lg:gap-x-5 md:gap-x-6 sm:gap-x-[10px] flex-wrap">
            <div className="flex items-center justify-center xl:rounded-iqXL lg:rounded-iqL md:rounded-iqM sm:rounded-[10px] sm:w-[100px] sm:h-[50px] md:w-[224px] md:h-[114px] lg:w-[252px] lg:h-[129px] xl:w-[312px] xl:h-[160px] bg-white relative shrink-0">
              <Image
                src="/assets/redesigned/partners/01.png"
                alt="partner's logo"
                width={78}
                height={66}
                className="xl:w-[108px] xl:h-[94px] lg:w-[87px] lg:h-[75px] md:w-[78px] md:h-[66px] sm:w-[34px] sm:h-[29px]"
              />
            </div>
            <div className="flex items-center justify-center xl:rounded-iqXL lg:rounded-iqL md:rounded-iqM sm:rounded-[10px] sm:w-[100px] sm:h-[50px] md:w-[224px] md:h-[114px] lg:w-[252px] lg:h-[129px] xl:w-[312px] xl:h-[160px] bg-white relative shrink-0">
              <Image
                src="/assets/redesigned/partners/02.png"
                alt="partner's logo"
                width={147}
                height={54}
                className="xl:w-[205px] xl:h-[76px] lg:w-[165px] lg:h-[61px] md:w-[147px] md:h-[54px] sm:w-[65px] sm:h-[23px]"
              />
            </div>
            <div className="flex items-center justify-center xl:rounded-iqXL lg:rounded-iqL md:rounded-iqM sm:rounded-[10px] sm:w-[100px] sm:h-[50px] md:w-[224px] md:h-[114px] lg:w-[252px] lg:h-[129px] xl:w-[312px] xl:h-[160px] bg-white relative shrink-0">
              <Image
                src="/assets/redesigned/partners/03.png"
                alt="partner's logo"
                width={78}
                height={66}
                className="xl:w-[108px] xl:h-[94px] lg:w-[87px] lg:h-[75px] md:w-[78px] md:h-[66px] sm:w-[34px] sm:h-[29px]"
              />
            </div>
          </div> */}
          <h2 className="font-bold text-[50px] text-center">
            Наши клиенты
          </h2>
          {/* <div className="flex items-center justify-center xl:gap-x-6 lg:gap-x-5 md:gap-x-6 sm:gap-x-[10px] flex-wrap">
            <div className="flex items-center justify-center xl:rounded-iqXL lg:rounded-iqL md:rounded-iqM sm:rounded-[10px] sm:w-[100px] sm:h-[50px] md:w-[224px] md:h-[114px] lg:w-[252px] lg:h-[129px] xl:w-[312px] xl:h-[160px] bg-white relative shrink-0">
              <Image
                src="/assets/redesigned/clients/01.png"
                alt="client's logo"
                width={103}
                height={15}
                className="xl:w-[144px] xl:h-[22px] lg:w-[116px] lg:h-[17px] md:w-[103px] md:h-[15px] sm:w-[46px] sm:h-[6px]"
              />
            </div>
            <div className="flex items-center justify-center xl:rounded-iqXL lg:rounded-iqL md:rounded-iqM sm:rounded-[10px] sm:w-[100px] sm:h-[50px] md:w-[224px] md:h-[114px] lg:w-[252px] lg:h-[129px] xl:w-[312px] xl:h-[160px] bg-white relative shrink-0">
              <Image
                src="/assets/redesigned/clients/02.png"
                alt="client's logo"
                width={107}
                height={29}
                className="xl:w-[150px] xl:h-[40px] lg:w-[121px] lg:h-[32px] md:w-[107px] md:h-[29px] sm:w-[48px] sm:h-[12px]"
              />
            </div>
            <div className="flex items-center justify-center xl:rounded-iqXL lg:rounded-iqL md:rounded-iqM sm:rounded-[10px] sm:w-[100px] sm:h-[50px] md:w-[224px] md:h-[114px] lg:w-[252px] lg:h-[129px] xl:w-[312px] xl:h-[160px] bg-white relative shrink-0">
              <Image
                src="/assets/redesigned/clients/03.png"
                alt="client's logo"
                width={78}
                height={66}
                className="xl:w-[108px] xl:h-[94px] lg:w-[87px] lg:h-[75px] md:w-[78px] md:h-[66px] sm:w-[34px] sm:h-[29px]"
              />
            </div>
          </div> */}
          <div className="mx-auto grid grid-cols-3 grid-rows-3 gap-[15px] justify-center items-center mb-[30px]">
            <div className="w-[230px] h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[20px]">
              ЛОГО
              {/* <Image src="/assets/redesigned/clients/02.png" alt="logo" width={144} height={22} /> */}
            </div>
            <div className="w-[230px] h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[20px]">
            ЛОГО
              {/* <Image src="/assets/redesigned/clients/02.png" alt="logo" width={144} height={22} /> */}
            </div>
            <div className="w-[230px] h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[20px]">
            ЛОГО
              {/* <Image src="/assets/redesigned/clients/02.png" alt="logo" width={144} height={22} /> */}
            </div>
            <div className="w-[230px] h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[20px]">
            ЛОГО
              {/* <Image src="/assets/redesigned/clients/02.png" alt="logo" width={144} height={22} /> */}
            </div>
            <div className="w-[230px] h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[20px]">
            ЛОГО
              {/* <Image src="/assets/redesigned/clients/02.png" alt="logo" width={144} height={22} /> */}
            </div>
            <div className="w-[230px] h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[20px]">
            ЛОГО
              {/* <Image src="/assets/redesigned/clients/02.png" alt="logo" width={144} height={22} /> */}
            </div>
            <div className="w-[230px] h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[20px]">
            ЛОГО
              {/* <Image src="/assets/redesigned/clients/02.png" alt="logo" width={144} height={22} /> */}
            </div>
            <div className="w-[230px] h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[20px]">
            ЛОГО
              {/* <Image src="/assets/redesigned/clients/02.png" alt="logo" width={144} height={22} /> */}
            </div>
            <div className="w-[230px] h-[95px] bg-iqBlueColor flex items-center justify-center rounded-[20px]">
            ЛОГО
              {/* <Image src="/assets/redesigned/clients/02.png" alt="logo" width={144} height={22} /> */}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
