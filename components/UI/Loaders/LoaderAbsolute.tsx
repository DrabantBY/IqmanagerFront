import React, { useState } from 'react';

interface Props {
  size: 'lg' | 'md' | 'sm';
  bgColor?: string;
  borderColor?: 'border-white' | string;
}

const LoaderAbsolute = ({
  size = 'sm',
  borderColor = 'border-white',
  bgColor,
}: Props) => {
  const [sizeVal] = useState(() => {
    return size === 'lg' ? 112 : size === 'md' ? 64 : 24;
  });
  const [widthVal] = useState(() => {
    return size === 'lg' ? 10 : size === 'md' ? 8 : 4;
  });

  return (
    <div
      className={`${bgColor} absolute animate-fadein  flex w-full items-center justify-center h-full inset-0 z-10`}
    >
      <div
        style={{
          height: `${sizeVal}px`,
          width: `${sizeVal}px`,
          borderWidth: `${widthVal}px`,
        }}
        className={`${borderColor} animate-spin text-white  rounded-full border-t-transparent`}
      />
    </div>
  );
};

export default LoaderAbsolute;
