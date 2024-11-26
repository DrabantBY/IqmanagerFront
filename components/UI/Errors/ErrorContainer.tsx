import { ReactNode } from "react";
import CategoriesGrid from "../CategoriesGrid/CategoriesGrid";

interface Props {
  title: string;
  button?: ReactNode;
  icon?: ReactNode;
  children?: ReactNode;
  showCategoriesGrid?: boolean;
}

const ErrorContainer = (props: Props) => {
  return (
    <>
      <div className="h-full animate-fadein w-full overflow-hidden flex flex-col min-h-[50vh] items-center justify-center">
        <div className="text-slate-300 h-32 w-32  mt-16 mb-8">{props.icon}</div>
        <span className="text-xl font-normal  text-center mb-8">
          {props.title}
        </span>
        {props.button}
        {props.children}
      </div>
      {props.showCategoriesGrid && <CategoriesGrid />}
    </>
  );
};

export default ErrorContainer;
