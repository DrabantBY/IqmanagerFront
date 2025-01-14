import { useTranslation } from 'next-i18next';
import React, { useRef } from 'react';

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
  const { t } = useTranslation('postspage');

  const handlePriceChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    setPrice: React.Dispatch<React.SetStateAction<number>>
  ) => {
    const value = parseInt(e.target.value) || 0;
    setPrice(value);
  };

  return (
    <div className="flex py-2 px-6 gap-x-2 w-full items-center bg-white rounded-iqM min-h-[60px] md:w-[320px]">
      <div className="text-lg font-bold text-iqPurple">{t('price')}:</div>
      <div className="flex items-center gap-x-2">
        <PriceInputField
          label={t('from')}
          value={minPrice}
          onChange={(e) => handlePriceChange(e, setMinPrice)}
        />
        <PriceInputField
          label={t('to')}
          value={maxPrice}
          onChange={(e) => handlePriceChange(e, setMaxPrice)}
        />
      </div>
    </div>
  );
};

interface PriceInputFieldProps {
  label: string;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const PriceInputField = ({ label, value, onChange }: PriceInputFieldProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex items-center gap-x-2 bg-white px-4 py-2 rounded-md border border-gray-200 focus-within:border-iqPurple"
    >
      <span className="text-sm text-iqGray">{label}:</span>
      <input
        ref={inputRef}
        type="number"
        value={value || ''}
        onChange={onChange}
        className="w-11 bg-transparent text-right text-iqPurple font-medium outline-none"
        placeholder="0"
        min={0}
      />
    </div>
  );
};

export default PriceRangeSection;



// function valuetext(value: number) {
//   return `${value}`;
// }

// export default function PriceRangeSection({
//   minPrice,
//   setMinPrice,
//   maxPrice,
//   setMaxPrice,
// }: Props) {
//   const { t } = useTranslation('postspage');

//   // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   const [value, setValue] = useState<number[]>([20, 37]);

//   const handleChange = (event: Event, newValue: number | number[]) => {
//     // setValue(newValue as number[]);

//     setMinPrice(parseInt(newValue[0]));
//     if (newValue[0] === '') {
//       setMinPrice(0);
//     }

//     setMaxPrice(parseInt(newValue[1]));
//     if (newValue[1] === '') {
//       setMaxPrice(0);
//     }
//   };

//   return (
//     <div className="md:w-[370px] sm:w-[320px] flex items-center gap-x-2 bg-white rounded-iqM py-2 px-6 min-h-[60px]">
//       <span className="xl:text-lg md:text-base sm:text-[13px] font-bold text-iqPurple">
//         {t('price')}:
//       </span>
//       <span className="text-iqPurple font-medium md:text-base sm:text-[13px] w-[86px] flex-grow-0">
//         {t('from')}&nbsp;{minPrice}
//       </span>
//       <Box sx={{ width: 200 }}>
//         <Slider
//           getAriaLabel={() => 'Price range'}
//           value={[minPrice, maxPrice]}
//           onChange={handleChange}
//           valueLabelDisplay="auto"
//           getAriaValueText={valuetext}
//           max={100000}
//           step={100}
//         />
//       </Box>
//       <span className="text-iqPurple font-medium md:text-base sm:text-[13px] w-max flex-grow-0">
//         {t('to')}&nbsp;{maxPrice}
//       </span>
//     </div>
//   );
// }
