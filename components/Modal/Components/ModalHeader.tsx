import React from "react";

interface Props {
  title: string;
  children: React.ReactNode;
  styles?: string;
}

const ModalHeader = (props: Props) => {
  return (
    <div
      className={`flex font-inter mb-8 mt-8 md:mt-0 text-3xl  items-center justify-between w-auto ${props.styles} `}
    >
      <span className="mr-2">{props.title}</span>
      {props.children}
    </div>
  );
};

export default ModalHeader;
