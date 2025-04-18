import clsx from 'clsx';

export const VideoSection = () => {
  return (
    <section
    className={clsx(
      "bg-[url('/assets/redesigned/video_bg.png')] bg-[50%_0] bg-cover bg-no-repeat",
      'lg:pt-[160px] md:pt-[130px] sm:pt-[48px] xl:pb-[100px] lg:pb-[80px] md:pb-[38px] sm:pb-[24px]'
    )}
    
    >
      <div className="video__container">
        <div className="flex flex-col items-center justify-center">
          <h2 className="title xl:mb-[100px] lg:mb-20 md:mb-[38px] sm:mb-[22px] text-center text-white xl:max-w-[872px] lg:max-w-[680px] md:max-w-[720px] sm:max-w-[320px]">
            <span className="text-transparent bg-clip-text bg-iqGradient">
              iQ manager&nbsp;
            </span>
            - это портал для связи звезд, артистов, музыкантов, ди-джеев,
            художников, танцоров, шоуменов, площадок для проведения мероприятия,
            кейтеринга, ресторанов, банкетных залов, логистических и
            автотранспортных компаний, оформителей, фотографов, видеографов,
            владельцев специализированного оборудования и всех работников
            индустрии развлечений напрямую <br/> с заказчиком
          </h2>
          <video
              controls
              preload="auto"
              poster="/assets/video/poster.jpg"
              controlsList="nodownload"
              className="sm:rounded-iqM md:rounded-iqL lg:rounded-iqXL sm:w-[320px] sm:h-[208px] md:w-[472px] md:h-[306px] lg:w-[632px] lg:h-[410px] xl:w-[872px] xl:h-[521px]"
            >
              <source src="/assets/video/IQmanager_video.mp4" type="video/mp4" />
              Ваш браузер не поддерживает тег видео.
          </video>
          {/* <iframe
            width="320"
            height="208"
            src="https://www.youtube.com/embed/cfiZyG8SNEI?si=_eZkZ1CHMz1MspEK"
            title="5 минут о проекте iQ manager"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className='sm:rounded-iqM md:rounded-iqL lg:rounded-iqXL sm:w-[320px] sm:h-[208px] md:w-[472px] md:h-[306px] lg:w-[632px] lg:h-[410px] xl:w-[872px] xl:h-[521px]'
          /> */}
        </div>
      </div>
    </section>
  );
};
