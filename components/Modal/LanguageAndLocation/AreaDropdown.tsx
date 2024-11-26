import { CheckIcon, XCircleIcon } from "@heroicons/react/solid";
import { CityType, CountryType, RegionType } from "../../../store/api/iqmApi";

// type Entry = {
//   id: number;
//   country?: string;
//   city?: string;
//   region?: string;
//   parent_id?: number;
// };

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
          className="absolute animate-fadein w-full pb-4 border  max-h-64 overflow-y-scroll bg-slate-50 top-[76px] rounded-md drop-shadow-xl z-10"
        >
          <div className="flex justify-end h-auto w-auto">
            <XCircleIcon className="h-7 w-7 cursor-pointer p-1" />
          </div>

          {newEntries.map((entry) => (
            <button
              type="button"
              tabIndex={tabIndex + 1}
              key={`dropdown-entry-${entry.value}-${entry.id}`}
              className="flex w-full group cursor-pointer py-[2px] items-center h-auto hover:bg-sky-400 hover:text-white transition-colors duration-75"
              onClick={(e) => {
                handleClickDropdownEntry(entry.value);
              }}
            >
              <div className="relative flex items-center justify-center h-9 w-9 px-1 mt-1">
                <CheckIcon className=" group-hover:block hidden h-5 w-5 fill-white" />
              </div>
              <span className="text-left">{entry.value}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
};
