import AboutUs from "./Sections/AboutUs";
import Downloads from "./Sections/Downloads";
import PaymentInfo from "./Sections/PaymentInfo";
import SocialMedia from "./Sections/SocialMedia";
import ToClient from "./Sections/ToClient";
import ToPartner from "./Sections/ToPartner";
import SuppliersPortal from "./Sections/SuppliersPortal";
import { useTranslation } from "next-i18next";

const Footer = () => {
  const { t } = useTranslation("footer");
  return (
    <footer className="w-full h-auto border-t  lg:px-10">
      <div className="flex overflow-hidden  mb-[88px] md:mb-0 mx-auto lg:py-6 top-[100vh] left-0 max-w-8xl w-full h-full  flex-col">
        <div className="flex flex-col lg:flex-row lg:flex-wrap justify-between ">
          <AboutUs
            title={t("about-us")}
            aboutUs={t("about-project")}
            bankDetails={t("bank-details")}
            clients={t("our-clients")}
            contacts={t("contacts")}
            ourEvents={t("our-events")}
            partners={t("our-partners")}
            posters={t("posters")}
            privacyPolicy={t("privacy-policy")}
          />
          <ToClient
            title={t("for-clients")}
            clientContractTemplate={t("client-contract-template")}
            clientInstruction={t("client-instruction")}
            paymentProcess={t("payment-process")}
          />
          <ToPartner
            title={t("for-partners")}
            partnerInstruction={t("partner-instruction")}
          />
          <div className="flex flex-col lg:mt-6 lg:flex-row md:w-full md:min-w-full md:justify-between lg:w-auto ">
            <SocialMedia title={t("social-media")} />
            <div className="lg:mx-6 " />
            <PaymentInfo title={t("accepted-payment-methods")} />
          </div>
        </div>
        <div className="flex flex-col lg:flex-row lg:mt-4 lg:justify-between ">
          <Downloads title={t("downloads")} />
          <SuppliersPortal title={t("supplier-portal")} />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
