import React from 'react';

interface Props {
  title: string;
  children?: React.ReactNode;
  styles?: string;
}

const ModalHeader = (props: Props) => {
  return (
    <div
      className={`pt-3 xl:mb-[49px] md:mb-[38px] sm:mb-6 xl:text-4xl md:text-[32px] sm:text-lg leading-[0.8] xl:tracking-[-0.72px] md:tracking-[-0.64px] sm:tracking-[-0.36px] font-extrabold text-iqPurple text-center ${props.styles}`}
    >
      <span>{props.title}</span>
      {props.children}
    </div>
  );
};

export default ModalHeader;
