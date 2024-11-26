import React, { ReactNode } from "react";

interface Props {
  children?: ReactNode;
  breadcrumb?: ReactNode;
  title: string;
}
const PageHeader = ({ title, children, breadcrumb }: Props) => {
  return (
    <div className="flex mt-8 mb-4 flex-col w-full h-auto ">
      <div className="flex flex-col md:flex-row items-baseline w-full mb-4">
        <h1
          className={`text-2xl md:text-3xl font-medium ${
            children ? "mb-2 md:mb-0" : ""
          }`}
        >
          {title}
        </h1>
        {children}
      </div>
      {breadcrumb}
    </div>
  );
};

export default PageHeader;
