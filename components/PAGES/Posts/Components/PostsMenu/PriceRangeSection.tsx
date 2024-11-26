import { useTranslation } from "next-i18next";
import React, { useRef } from "react";

interface Props {
  minPrice: number;
  maxPrice: number;
  setMinPrice: React.Dispatch<React.SetStateAction<number>>;
  setMaxPrice: React.Dispatch<React.SetStateAction<number>>;
}
const PriceRangeSection = ({
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
}: Props) => {
  const { t } = useTranslation("postspage");

  const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (parseInt(e.target.value)) {
      setMinPrice(parseInt(e.target.value));
    }
    if (e.target.value === "") {
      setMinPrice(0);
    }
  };
  const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (parseInt(e.target.value)) {
      setMaxPrice(parseInt(e.target.value));
    }
    if (e.target.value === "") {
      setMaxPrice(0);
    }
  };

  return (
    <div className="flex flex-col w-full h-auto mt-3">
      <div className="text-sm font-medium mb-2">{t("price")}</div>
      <div className="flex w-auto space-x-2 md:space-x-0 md:flex-col">
        <PriceInputField
          label={t("from")}
          value={minPrice}
          onChange={(e) => handleMinPriceChange(e)}
        />

        <PriceInputField
          label={t("to")}
          onChange={(e) => handleMaxPriceChange(e)}
          value={maxPrice}
        />
      </div>
    </div>
  );
};

interface IPriceInputProps {
  label: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => any;
  value: number;
}

const PriceInputField = ({ label, onChange, value }: IPriceInputProps) => {
  const inputFieldRef = useRef<HTMLInputElement>(null);

  if (value === null) {
    value = 0;
  }
  return (
    <div
      onClick={() => {
        if (inputFieldRef.current) {
          inputFieldRef.current.focus();
        }
      }}
      className="w-full h-10 bg-white flex items-baseline justify-between rounded relative px-4 py-2 my-1 focus-within:ring-2 border ring-sky-500"
    >
      <span className=" text-sm flex items-baseline h-full w-fit mr-2 text-slate-500/80">
        {label}
      </span>
      <input
        ref={inputFieldRef}
        type="number"
        className={` flex items-baseline text-black w-full outline-none text-sm`}
        value={
          value.toString().startsWith("0") ? value.toString().slice(1) : value
        }
        onChange={(e) => onChange(e)}
      />
    </div>
  );
};

export default PriceRangeSection;
