import { CheckIcon } from "@heroicons/react/outline";
import React, { useEffect, useState } from "react";
import LoaderAbsolute from "../Loaders/LoaderAbsolute";

interface Props {
  title: string;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  success?: boolean;
  handleClick?: (a?: unknown) => unknown;
}
const TransparentBtn = ({
  title,
  type,
  disabled = false,
  loading = false,
  success = false,
  handleClick,
}: // handleClick,
Props) => {
  const [waitLoading, setWait] = useState(false);
  useEffect(() => {
    if (loading) {
      setWait(true);
    }
  }, [loading]);

  useEffect(() => {
    if (waitLoading) {
      const timer = setTimeout(() => setWait(false), 400);
      return () => {
        clearTimeout(timer);
      };
    }
  }, [waitLoading]);

  return (
    <button
      onClick={() => {
        if (handleClick) {
          handleClick();
        }
      }}
      disabled={disabled}
      type={type}
      className={`btn-transparent ${
        disabled
          ? " pointer-events-none cursor-default"
          : " pointer-events-auto cursor-pointer"
      }  w-full relative group `}
    >
      {waitLoading && (
        <span
          className={`transition-opacity ${
            waitLoading ? "opacity-100" : "opacity-0"
          }`}
        >
          <LoaderAbsolute size="sm" borderColor="border-slate-200" />
        </span>
      )}
      {success && !waitLoading && (
        <CheckIcon className="text-white h-6 w-6 animate-popup" />
      )}
      <span
        className={`transition-opacity ${
          waitLoading || success ? "opacity-0" : "opacity-100"
        }`}
      >
        {title}
      </span>
    </button>
  );
};

export default TransparentBtn;
