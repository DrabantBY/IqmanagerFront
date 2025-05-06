import clsx from 'clsx';
import Link from 'next/link';
import { OKIcon, TiktokIcon, VKIcon, YoutubeIcon } from '../../../UI/Icons';

interface Props {
  title: string;
  className?: string;
}

const SocialMedia = (props: Props) => {
  const links = [
    {
      title: 'youtube',
      link: 'https://www.youtube.com/channel/UCd1xferOKdSYP4o0CNYwA-A',
      component: (
        <YoutubeIcon className="w-[28px] md:w-[72px] xl:w-[144px] h-auto" />
      ),
    },
    {
      title: 'vk',
      link: 'https://vk.com/public170148837',
      component: (
        <VKIcon className="w-[28px] md:w-[56px] xl:w-[112px] h-auto" />
      ),
    },
    {
      title: 'ok',
      link: 'https://ok.ru/profile/592150564882',
      component: (
        <OKIcon className="w-[28px] md:w-[58px] xl:w-[116px] h-auto" />
      ),
    },
    {
      title: 'tiktok',
      link: 'https://www.tiktok.com/@iqmanager',
      component: (
        <TiktokIcon className="w-[28px] md:w-[58px] xl:w-[116px] h-auto" />
      ),
    },
  ];

  return (
    <section className="flex flex-col justify-center items-center gap-[5vh]">
      <h3 className="mb-4 md:mb-5 text-[30px] md:text-[36px] text-white mt-[25px] md:mt-[97px] text-center">
        Оставайтесь в курсе новостей
      </h3>
      <nav
        className={clsx(
          'flex flex-wrap gap-[35px] md:gap-[66px] text-iqBlueColor justify-center items-center',
          props.className,
        )}
      >
        {links.map((l) => (
          <Link
            key={`link-${l.title}`}
            href={l.link}
            target="_blank"
            className="w-[58px] h-[58px] md:w-[115px] md:h-[115px] xl:w-[230px] xl:h-[230px] bg-white rounded-full flex items-center justify-center shadow-md hover:bg-iqAccentColor hover:text-iqBlueColor transition-all"
          >
            {l.component}
          </Link>
        ))}
      </nav>
    </section>
  );
};

export default SocialMedia;
