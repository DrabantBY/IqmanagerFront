import { CheckIcon } from "@heroicons/react/outline";
import React from "react";
import LoaderAbsolute from "../Loaders/LoaderAbsolute";

interface Props {
  title: string;
  loading?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  success?: boolean;
  handleClick?: (a?: unknown) => unknown;
}
const PrimaryBtn = ({
  title,
  type,
  disabled = false,
  loading = false,
  success = false,
  handleClick,
}: // handleClick,
Props) => {
  return (
    <button
      onClick={() => {
        if (handleClick) {
          handleClick();
        }
      }}
      disabled={disabled}
      type={type}
      className={`btn-primary ${
        disabled
          ? "bg-sky-300 pointer-events-none cursor-default"
          : "bg-sky-500 pointer-events-auto cursor-pointer"
      }  w-full relative group `}
    >
      {loading && (
        <span
          className={`transition-opacity ${
            loading ? "opacity-100" : "opacity-0"
          }`}
        >
          <LoaderAbsolute size="sm" />
        </span>
      )}
      {success && !loading && (
        <CheckIcon className="text-white h-6 w-6 animate-popup" />
      )}
      <span
        className={`transition-opacity ${
          loading || success ? "opacity-0" : "opacity-100"
        }`}
      >
        {title}
      </span>
    </button>
  );
};

export default PrimaryBtn;
