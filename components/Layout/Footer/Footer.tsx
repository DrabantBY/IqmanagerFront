import AboutUs from './Sections/AboutUs';
// import Downloads from './Sections/Downloads';
// import PaymentInfo from './Sections/PaymentInfo';
import SocialMedia from './Sections/SocialMedia';
import ToClient from './Sections/ToClient';
import ToPartner from './Sections/ToPartner';
// import SuppliersPortal from './Sections/SuppliersPortal';
import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import Image from 'next/image';
import Button from '../../UI/Buttons/Button';
import FirstColumn from './Sections/FirstColumn';
import Logo from '../../../public/assets/redesigned/logo/logo.svg';
import SecondColumn from './Sections/SecondColumn';

const Footer = () => {
  const { t } = useTranslation<'footer'>('footer');

  return (
      <footer
        className="footer__container w-full bg-iqBlueColor font-interTight font-semibold text-[20px] rounded-tl-iqL rounded-tr-iqL bg-no-repeat bg-cover bg-bottom"
        style={{
          backgroundImage: 'url("/assets/redesigned/footer/footer_bg.svg")',
          backgroundPosition: 'bottom center',
        }}
      >   
      {/* Соцсети */}
        <SocialMedia
          title={t('social-media')}
        />
      <div className="footer__container flex items-center gap-[240px] md:gap-[10vw] pb-[10vh] mt-[10vh]">
        {/* Логотип */}
        <Link
          href="/"
          className="sm:row-start-3 sm:col-start-1 md:row-start-1 md:col-span-1 flex shrink-0 items-center cursor-pointer p-0 relative w-[300px] h-auto "
        >
            <Logo className="w-full h-auto text-white" />
        </Link>
        <div className='flex gap-[100px] '>
          <FirstColumn />
          <SecondColumn />
        </div>

        {/* <AboutUs
          title={t('about-us')}
          aboutUs={t('about-project')}
          bankDetails={t('bank-details')}
          clients={'Клиенты'}
          contacts={t('contacts')}
          ourEvents={'Фотоотчёты'}
          partners={t('our-partners')}
          posters={t('posters')}
          privacyPolicy={t('privacy-policy')}
        />

        <ToClient
          title={'Заказчику'}
          clientContractTemplate={t('client-contract-template')}
          clientInstruction={t('client-instruction')}
          paymentProcess={'Описание процесса оплаты'}
        />

        <ToPartner
          title={t('for-partners')}
          partnerInstruction={t('partner-instruction')}
        />

        <Link href="/categories">
          <Button
            style="FANCY"
            title="В каталог"
            type="button"
            className="sm:row-start-1 md:row-start-2 xl:text-lg sm:text-sm"
          />
        </Link> */}
{/* 
        <div className="text-iqGray xl:text-sm md:text-xs sm:text-[10px] col-start-1 justify-self-start">
          &copy;IQManager 2018-2025
        </div>

        <div className="text-iqGray xl:text-sm md:text-xs sm:text-[10px] md:col-start-2 md:col-span-2 md:justify-self-center sm:row-start-3 sm:col-start-2 sm:col-span-2 sm:justify-self-end">
          ООО «Ай Кью Менеджер»
        </div>

        <Link
          href="/privacy-policy"
          className="sm:col-start-2 sm:col-span-2 sm:justify-self-end md:col-start-4 md-col-span-1 text-iqGray xl:text-sm md:text-xs sm:text-[10px] hover:text-iqPurple hover:underline hover:underline-offset-4 transition-colors"
        >
          Политика конфиденциальности
        </Link> */}
        </div>
    </footer>
  );
};

export default Footer;
