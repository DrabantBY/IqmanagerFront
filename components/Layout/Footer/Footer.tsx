import SocialMedia from './Sections/SocialMedia';
import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import FirstColumn from './Sections/FirstColumn';
import Logo from '../../../public/assets/redesigned/logo/logo.svg';
import SecondColumn from './Sections/SecondColumn';
import styles from './Footer.module.css';
import clsx from 'clsx';

const Footer = () => {
  const { t } = useTranslation<'footer'>('footer');

  return (
    <footer
      className={clsx(
        `w-full px-[20px] bg-iqBlueColor font-interTight font-semibold text-[20px] rounded-tl-iqL rounded-tr-iqL bg-no-repeat bg-cover bg-top`,
        styles.footerBg,
        )}
    >
      <SocialMedia title={t('social-media')} />
      <div className="footer__container flex flex-col-reverse md:flex-row flex-wrap items-center gap-[15px] md:gap-[70px] xl:gap-[240px] pb-[10vh] mt-[10vh]">
        <Link
          href="/"
          className="sm:row-start-3 sm:col-start-1 md:row-start-1 md:col-span-1 flex shrink-0 items-center cursor-pointer p-0 relative w-[88px] md:w-[300px] h-auto "
        >
          <Logo className="w-full h-auto text-white" />
        </Link>
        <div className="flex gap-[10px] md:gap-[40px] xl:gap-[100px] text-[14px] md:text-[20px]">
          <FirstColumn />
          <SecondColumn />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
