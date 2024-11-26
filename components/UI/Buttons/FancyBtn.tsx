import React, { ReactNode } from "react";
import LoaderAbsolute from "../Loaders/LoaderAbsolute";
interface Props {
  onClick?: (any) => any;
  type?: "button" | "submit";
  selected?: boolean;
  children?: ReactNode;
  title: string;
  isLoading?: boolean;
  disabled?: boolean;
}
const FancyBtn = ({
  type,
  title,
  children,
  onClick,
  isLoading,
  selected,
  disabled,
}: Props) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${
        disabled ? "pointer-events-none opacity-50" : ""
      } z-auto h-auto w-full px-5 py-2 flex text-white group bg-transparent relative rounded overflow-hidden`}
    >
      <div
        className={` w-full relative peer z-20 h-auto flex items-center justify-center`}
      >
        {isLoading && <LoaderAbsolute size="sm" borderColor="border-white" />}
        <div
          className={`${isLoading ? "opacity-0" : "opacity-100"} h-auto w-auto`}
        >
          {children}
        </div>
        <span
          className={`${
            isLoading ? "opacity-0" : "opacity-100"
          } transition-opacity z-20 relative font-medium text-sm text-white`}
        >
          {title}
        </span>
      </div>

      {!selected ? (
        <>
          <div className="animate-fadein h-full z-10 peer opacity-100 w-full absolute top-0 left-0 bg-gradient-to-tr from-sky-500 to-indigo-500 " />
          <div className=" pointer-events-none h-full z-10 w-full absolute top-0 left-0 peer opacity-0 transition-opacity peer-hover:opacity-100 bg-gradient-to-br from-rose-500 via-red-400 to-red-500" />
        </>
      ) : (
        <div className="animate-fadein h-full z-10 peer w-full absolute top-0 left-0 bg-gradient-to-tl from-orange-400 to-rose-400 " />
      )}
    </button>
  );
};

export default FancyBtn;
