import { useTranslation } from 'next-i18next';
import React from 'react';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import { useState } from 'react';

interface Props {
  minPrice: number;
  maxPrice: number;
  setMinPrice: React.Dispatch<React.SetStateAction<number>>;
  setMaxPrice: React.Dispatch<React.SetStateAction<number>>;
}
// const PriceRangeSection = ({
//   minPrice,
//   setMinPrice,
//   maxPrice,
//   setMaxPrice,
// }: Props) => {
//   const { t } = useTranslation('postspage');

//   const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (parseInt(e.target.value)) {
//       setMinPrice(parseInt(e.target.value));
//     }
//     if (e.target.value === '') {
//       setMinPrice(0);
//     }
//   };
//   const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (parseInt(e.target.value)) {
//       setMaxPrice(parseInt(e.target.value));
//     }
//     if (e.target.value === '') {
//       setMaxPrice(0);
//     }
//   };

//   return (
//     <div className="flex py-2 px-6 gap-x-2 w-full items-center bg-white rounded-iqM">
//       <div className="text-lg font-bold text-iqPurple">{t('price')}</div>
//       <div className="flex w-auto space-x-2 md:space-x-0 md:flex-col">
//         <PriceInputField
//           label={t('from')}
//           value={minPrice}
//           onChange={(e) => handleMinPriceChange(e)}
//         />

//         <PriceInputField
//           label={t('to')}
//           onChange={(e) => handleMaxPriceChange(e)}
//           value={maxPrice}
//         />
//       </div>
//     </div>
//   );
// };

// interface IPriceInputProps {
//   label: string;
//   onChange: (e: React.ChangeEvent<HTMLInputElement>) => unknown;
//   value: number;
// }

// const PriceInputField = ({ label, onChange, value }: IPriceInputProps) => {
//   const inputFieldRef = useRef<HTMLInputElement>(null);

//   if (value === null) {
//     value = 0;
//   }
//   return (
//     <div
//       onClick={() => {
//         if (inputFieldRef.current) {
//           inputFieldRef.current.focus();
//         }
//       }}
//       className="w-full h-10 bg-white text-lg font-medium flex items-baseline justify-between rounded relative px-4 py-2 my-1 focus-within:ring-2 border ring-sky-500"
//     >
//       <span className="text-sm flex items-baseline h-full w-fit mr-2 text-slate-500/80">
//         {label}
//       </span>
//       <input
//         ref={inputFieldRef}
//         type="number"
//         className="flex items-baseline text-black w-full outline-none text-sm"
//         value={
//           value.toString().startsWith('0') ? value.toString().slice(1) : value
//         }
//         onChange={(e) => onChange(e)}
//       />
//     </div>
//   );
// };

// export default PriceRangeSection;



function valuetext(value: number) {
  return `${value}`;
}

export default function PriceRangeSection({
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
}: Props) {
  const { t } = useTranslation('postspage');

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [value, setValue] = useState<number[]>([20, 37]);

  const handleChange = (event: Event, newValue: number | number[]) => {
    // setValue(newValue as number[]);

    setMinPrice(parseInt(newValue[0]));
    if (newValue[0] === '') {
      setMinPrice(0);
    }

    setMaxPrice(parseInt(newValue[1]));
    if (newValue[1] === '') {
      setMaxPrice(0);
    }
  };

  return (
    <div className="md:w-[370px] sm:w-[320px] flex items-center gap-x-2 bg-white rounded-iqM py-2 px-6 min-h-[60px]">
      <span className="xl:text-lg md:text-base sm:text-[13px] font-bold text-iqPurple">
        {t('price')}:
      </span>
      <span className="text-iqPurple font-medium md:text-base sm:text-[13px] w-[86px] flex-grow-0">
        {t('from')}&nbsp;{minPrice}
      </span>
      <Box sx={{ width: 200 }}>
        <Slider
          getAriaLabel={() => 'Price range'}
          value={[minPrice, maxPrice]}
          onChange={handleChange}
          valueLabelDisplay="auto"
          getAriaValueText={valuetext}
          max={100000}
          step={100}
        />
      </Box>
      <span className="text-iqPurple font-medium md:text-base sm:text-[13px] w-max flex-grow-0">
        {t('to')}&nbsp;{maxPrice}
      </span>
    </div>
  );
}
