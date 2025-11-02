import CloseIcon from 'public/assets/svg/close.svg';

export interface BackOficceDataItemProps {
  title: string;
  value?: string | number;
  children?: React.ReactNode;
}

export interface BackOficceDataCardContainerProps {
  data: BackOficceDataItemProps[];
  deleteEvent?: (id: number) => void;
  id?: number;
  disableDelete?: boolean;
}

export const BackOficceDataCard = ({
  data,
  deleteEvent,
  id,
  disableDelete = false,
}: BackOficceDataCardContainerProps) => {
  return (
    <div className="relative w-full flex justify-evenly gap-x-4 gap-y-4 bg-white rounded-iqL p-6 pr-8 md:flex-row sm:flex-col sm:items-start">
      {data.map((item) => (
        <div
          className="flex md:flex-col gap-y-3 items-center sm:flex-row gap-x-2"
          key={`${item.title}-${id}`}
        >
          <h3 className="text flex justify-center items-center text-center rounded-iqM bg-iqGray text-iqDarkGray px-6 py-2">
            {item.title}
          </h3>
          {item.value && <p className="text text-center">{item.value}</p>}
          {item.children && item.children}
        </div>
      ))}
      {deleteEvent && !disableDelete && id && (
        <CloseIcon
          onClick={() => deleteEvent(id)}
          className="absolute top-3 right-6 cursor-pointer text-iqGray hover:text-iqDarkGradientColor transition-colors duration-200"
        />
      )}
      {disableDelete && (
        <CloseIcon className="absolute top-3 right-6 cursor-not-allowed text-iqGray" />
      )}
    </div>
  );
};
