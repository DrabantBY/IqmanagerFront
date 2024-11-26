import { ReactNode, useEffect } from 'react';
import CategoriesGrid from '../CategoriesGrid/CategoriesGrid';

interface Props {
  title: string;
  button?: ReactNode;
  icon?: ReactNode;
  children?: ReactNode;
  showCategoriesGrid?: boolean;
  onClose?: (arg: boolean) => void;
}


const ErrorContainer = (props: Props) => {
  const { onClose } = props;

    useEffect(() => {
      const id = setTimeout(() => {
        if (onClose) {
          onClose(false);
        }
      }, 3000);
      return () => {
        clearTimeout(id);
      };
    }, [onClose]);
  return (
    <>
      <section className="animate-fadein lg:pb-[189px] md:pb-[109px] sm:pb-[48px] min-h-[50vh]">
        <div className="error__container w-full flex flex-col gap-y-4 items-center justify-center">
          <div className="text-iqPurple h-32 w-32 mt-16 mb-8">
            {props.icon}
          </div>
          <span className="title text-center mb-8">
            {props.title}
          </span>
          {props.button}
          {props.children}
        </div>
      </section>
      {props.showCategoriesGrid && <CategoriesGrid />}
    </>
  );
};

export default ErrorContainer;
