import EmojiSadIcon from 'public/assets/svg/emoji-sad.svg';
import Head from 'next/head';
import Image from 'next/image';
import { useState } from 'react';
import { ImagesModal } from '../components/ImagesModal/ImagesModal';
import ErrorContainer from '../components/UI/Errors/ErrorContainer';
import AspectImage from '../components/UI/Images/AspectImage';
import { LoaderMain } from '../components/UI/Loaders/LoaderMain';
import PageHeader from '../components/UI/PageHeader';
import { useGetPostersQuery } from '../store/api/footerApi';
import { ImageType } from '../store/Posts/postByIdSlice';
import fallbackBase64Img from '../utils/fallbackBase64Img';
import { CLIENT_SERVER_BASE } from '../consts/url';

const Posters = () => {
  const { data, isLoading, error } = useGetPostersQuery(null);

  const [showImagesModal, setShowImagesModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const images: ImageType[] = data
    ? data.map((item) => ({
        id: item.id,
        path: item.path,
      }))
    : [];

  return (
    <>
      <Head>
        <title>
          Афиша мероприятий. Организация и проведение праздников event-агентство
          IQManager
        </title>
        <meta
          name="description"
          content="Вы можете ознакомиться с мероприятиями, проводимыми нашим агентством"
        />
      </Head>
      {data && (
        <div className="animate-fadein">
          <ImagesModal
            setShowImagesModal={setShowImagesModal}
            showImagesModal={showImagesModal}
            images={images}
            selectedImage={selectedImage}
          />

          <PageHeader title="Наша афиша"></PageHeader>
          <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
            <div className="posters__container">
              <div className="grid md:grid-cols-3 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-4 md:gap-x-6 md:gap-y-6 h-auto">
                {data.map((item, index) => (
                  <div
                    onClick={() => {
                      setSelectedImage(index);
                      setShowImagesModal(true);
                    }}
                    className="relative rounded-iqL overflow-hidden max-w-[424px] w-full h-full place-self-center cursor-pointer"
                    key={`poster-photo-${item.id}`}
                  >
                    <AspectImage
                      heightAspect={594}
                      widthAspect={424}
                      style="rounded-iqL"
                    >
                      <Image
                        blurDataURL={fallbackBase64Img}
                        placeholder="blur"
                        src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${encodeURIComponent(item.path)}`}
                        layout="fill"
                        objectFit="cover"
                        objectPosition="top"
                        alt={`Афиша фото ${item.name}`}
                      />
                    </AspectImage>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}
      {error && (
        <ErrorContainer
          title="Не удалось загрузить афишу"
          icon={<EmojiSadIcon />}
        ></ErrorContainer>
      )}
      {isLoading && <LoaderMain />}
    </>
  );
};

export default Posters;

export interface PosterType {
  name: string;
  path: string;
  id: number;
}
