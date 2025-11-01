import CheckIcon from 'public/assets/svg/check.svg';
import clsx from 'clsx';
import { CityType, CountryType, RegionType } from '../../../store/api/iqmApi';

interface Props {
  userInput?: string;
  handleClickDropdownEntry: (value: string) => void;
  entries: CityType[] | RegionType[] | CountryType[];
  tabIndex: number;
}

export const AreaDropdown = ({
  handleClickDropdownEntry,
  entries,
  tabIndex,
}: Props) => {
  const newEntries = entries.map((entry) => {
    return {
      ...entry,
      value: entry.city
        ? entry.city
        : entry.country
          ? entry.country
          : entry.region,
    };
  });

  return (
    <>
      {newEntries && Array.isArray(newEntries) && (
        <div
          tabIndex={tabIndex}
          className="absolute animate-fadein w-[70%] pt-4 max-h-[160px] overflow-y-scroll bg-white top-[50%] left-[30%] rounded-[10px] drop-shadow-xl z-50"
        >
          {/* <div className="flex justify-end h-auto w-auto">
            <XCircleIcon className="h-7 w-7 cursor-pointer p-1" />
          </div> */}

          {newEntries.map((entry) => (
            <button
              type="button"
              tabIndex={tabIndex + 1}
              key={`dropdown-entry-${entry.value}-${entry.id}`}
              className={clsx(
                'areaDropdownBtn',
                'flex w-full group cursor-pointer py-[2px] items-center h-auto rounded-[10px] focus:bg-iqPurple focus:text-white hover:bg-iqPurple hover:text-white transition-colors',
              )}
              onClick={() => {
                handleClickDropdownEntry(entry.value);
              }}
            >
              <div className="relative flex items-center justify-center h-9 w-9 px-1 mt-1 rounded-t-[10px]">
                <CheckIcon className="group-hover:block hidden h-5 w-5 fill-white" />
              </div>
              <span className="text-left">{entry.value}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
};
