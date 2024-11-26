import React, { useState } from "react";

interface Props {
  size: "lg" | "md" | "sm";
  bgColor?: string;
  borderColor?: "border-white" | string;
}

const LoaderAbsolute = ({
  size = "sm",
  borderColor = "border-white",
  bgColor,
}: Props) => {
  const [sizeVal, __] = useState(() => {
    return size === "lg" ? 112 : size === "md" ? 64 : 24;
  });
  const [widthVal, _] = useState(() => {
    return size === "lg" ? 10 : size === "md" ? 8 : 4;
  });

  return (
    <div
      className={`absolute animate-fadein ${bgColor}  flex w-full items-center justify-center h-full inset-0 z-10 `}
    >
      <div
        style={{
          height: `${sizeVal}px`,
          width: `${sizeVal}px`,
          borderWidth: `${widthVal}px`,
        }}
        className={`animate-spin text-white ${borderColor} rounded-full border-t-transparent`}
      />
    </div>
  );
};

export default LoaderAbsolute;
