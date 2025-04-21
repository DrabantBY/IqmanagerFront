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
import { useRouter } from 'next/router';

const Footer = () => {
  const { t } = useTranslation<'footer'>('footer');

  const router = useRouter();

  return (
    <footer className="w-full">
      <div className="footer__container grid md:grid-cols-4 sm:grid-cols-[3_minmax(110px,_1fr)] md:justify-items-stretch sm:justify-items-stretch gap-x-1 xl:gap-y-12 md:gap-y-[38px] sm:gap-y-6 lg:p-[48px] md:p-[38px] sm:p-3 bg-white md:rounded-iqXL sm:rounded-iqM">
        {/* ✅ Логотип */}
        <Link
          href="/"
          className="sm:row-start-3 sm:col-start-1 md:row-start-1 md:col-span-1 flex shrink-0 items-center cursor-pointer p-0 relative xl:w-[264px] xl:h-[66px] lg:w-[222px] lg:h-[55.5px] md:w-[153px] md:h-[38px] sm:w-[112px] sm:h-[28px]"
        >
          <Image
            priority
            alt="iqmanager logo"
            fill
            src="/assets/redesigned/logo/logo.png"
          />
        </Link>

        {/* Основные секции */}
        <AboutUs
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

        {/* Кнопка */}
        <Button
          style="FANCY"
          title="В каталог"
          type="button"
          onClick={() => {
            router.push('/categories');
          }}
          className="sm:row-start-1 md:row-start-2 xl:text-lg sm:text-sm"
        />

        {/* Соцсети */}
        <SocialMedia
          title={t('social-media')}
          className="md:col-start-4 md:col-span-1 md:row-start-2 md:justify-self-stretch sm:row-start-1 sm:col-start-2 sm:col-span-2 sm:justify-self-end"
        />

        {/* Текстовые подписи */}
        <div className="text-iqGray xl:text-sm md:text-xs sm:text-[10px] col-start-1 justify-self-start">
          &copy;IQManager 2018-2025
        </div>

        <div className="text-iqGray xl:text-sm md:text-xs sm:text-[10px] md:col-start-2 md:col-span-2 md:justify-self-center sm:row-start-3 sm:col-start-2 sm:col-span-2 sm:justify-self-end">
          ООО «Ай Кью Менеджер»
        </div>

        {/* ✅ Политика */}
        <Link
          href="/privacy-policy"
          className="sm:col-start-2 sm:col-span-2 sm:justify-self-end md:col-start-4 md-col-span-1 text-iqGray xl:text-sm md:text-xs sm:text-[10px] hover:text-iqPurple hover:underline hover:underline-offset-4 transition-colors"
        >
          Политика конфиденциальности
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
