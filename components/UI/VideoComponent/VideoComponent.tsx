import clsx from 'clsx';

interface VideoComponentProps {
  header?: string;
  title?: string;
  link: string;
  className?: string;
  width: string;
  height: string;
}

export const VideoComponent = ({
  title,
  link,
  header,
  width,
  height,
  className,
}: VideoComponentProps) => {
  return (
    <div className="flex flex-col items-center justify-center">
      <h2 className="boldText md:mb-6 sm:mb-3 text-center max-w-[320px] flex-grow">
        {header}
      </h2>
      <iframe
        width={width}
        height={height}
        src={link}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className={clsx(
          'sm:rounded-iqM lg:rounded-iqXL sm:w-[320px] sm:h-[208px] lg:w-[468px] lg:h-[285px] md:w-[348px] md:h-[212px] xl:w-[558px] xl:h-[340px]',
          className,
        )}
      />
    </div>
  );
};
