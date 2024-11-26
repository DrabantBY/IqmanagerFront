// loc ok
// seo ok

import { EmojiSadIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Head from "next/head";
import Image from "next/image";
import { useState } from "react";
import { ImagesModal } from "../components/ImagesModal/ImagesModal";
import FooterPageNavbar from "../components/PAGES/FooterPages/FooterPageNavbar";
import ErrorContainer from "../components/UI/Errors/ErrorContainer";
import AspectImage from "../components/UI/Images/AspectImage";
import { LoaderMain } from "../components/UI/Loaders/LoaderMain";
import PageHeader from "../components/UI/PageHeader";
import { useGetPhotoReportsQuery } from "../store/api/footerApi";
import { ImageType } from "../store/Posts/postByIdSlice";
import fallbackBase64Img from "../utils/fallbackBase64Img";

const OurEvents = () => {
  const { t } = useTranslation("our-events");
  const { data, error, isLoading } = useGetPhotoReportsQuery(null);
  const [showImagesModal, setShowImagesModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  let images: ImageType[];
  if (data) {
    images = data.map((item) => {
      return {
        id: item.id,
        path: item.path,
      };
    });
  }
  return (
    <>
      <Head>
        <title>{t("our-events-header")} | IQManager</title>
        <meta name="description" content={t("seoDesc")} />
      </Head>
      {data && (
        <div className="flex  flex-col w-full max-w-8xl mb-32">
          <ImagesModal
            setShowImagesModal={setShowImagesModal}
            showImagesModal={showImagesModal}
            images={images}
            selectedImage={selectedImage}
          />

          <PageHeader title={t("our-events-header")}></PageHeader>
          <FooterPageNavbar />

          <div className="grid  bg-white p-8 lg:p-16 shadow-sm rounded-lg grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {data.map((item, index) => (
              <div
                onClick={() => {
                  setSelectedImage(index);
                  setShowImagesModal(true);
                }}
                className="relative rounded-sm overflow-hidden shadow-sm cursor-pointer "
                key={`event-photo-${item.id}`}
              >
                <AspectImage>
                  <Image
                    src={`${process.env.NEXT_PUBLIC_SERVER_BASE}/api/downloadImage?key=${item.path}`}
                    layout="fill"
                    placeholder="blur"
                    blurDataURL={fallbackBase64Img}
                    objectFit="cover"
                    alt={`${t("image-alt")} ${item.name}`}
                  />
                </AspectImage>
              </div>
            ))}
          </div>
        </div>
      )}
      {isLoading && <LoaderMain />}
      {error && (
        <ErrorContainer
          title={t("error-text")}
          icon={<EmojiSadIcon />}
        ></ErrorContainer>
      )}
    </>
  );
};

export default OurEvents;

export const getStaticProps = async ({ locale }) => {
  return {
    props: {
      ...(await serverSideTranslations(locale as string, [
        "common",
        "header",
        "footer",
        "sidebar",
        "modals",
        "our-events",
      ])),
    },
  };
};
