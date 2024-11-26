import { ChangeEvent, useState} from 'react';
import useDebounce from '../../../../hooks/useDebounce';
import {
  useGetCitiesQuery,
  useGetCountriesQuery,
  useGetRegionsQuery,
} from '../../../../store/api/iqmApi';
import { useNewPostFields } from '../../model/selectors/newPostSelectors';
import { useNewPostActions } from '../../model/slice/newPostSlice';
import { Input } from '../../../UI/Input/Input';
import { AreaDropdown } from '../../../Modal/LanguageAndLocation/AreaDropdown';
import { PostSchema } from '../../model/types/post';

const AreaSelectionInput = () => {
  const formFields = useNewPostFields();
  const newPostActions = useNewPostActions();

  const debounceValue = 250;
  const debouncedUserCountry = useDebounce(formFields.country, debounceValue);
  const debouncedUserRegion = useDebounce(formFields.region, debounceValue);
  const debouncedUserCity = useDebounce(formFields.city, debounceValue);

  const [countryVerified, setCountryVerified] = useState(false);
  const [regionVerified, setRegionVerified] = useState(false);
  const [cityVerified, setCityVerified] = useState(false);

  // DATA FETCHING
  const countriesData = useGetCountriesQuery(
    debouncedUserCountry?.toLowerCase(),
    {
      skip: !debouncedUserCountry,
    },
  );

  const regionsData = useGetRegionsQuery(
    {
      parentId:
        countriesData.data &&
        countriesData.data[0] &&
        countriesData.data[0].id.toString() // check for zero-id
          ? countriesData.data[0].id
          : null,
      region: debouncedUserRegion?.toLowerCase(),
    },
    {
      skip: !debouncedUserRegion,
    },
  );

  const citiesData = useGetCitiesQuery(
    {
      parentId:
        regionsData.currentData &&
        regionsData.data[0] &&
        regionsData.data[0].id.toString()
          ? regionsData.data[0].id
          : null,
      city: debouncedUserCity?.toLowerCase(),
    },
    {
      skip: !debouncedUserCity,
    },
  );

  // DATA VERIFICATION ========================================
  const validateCity = async (value: string) => {
    if (citiesData && citiesData.data && citiesData.data.length > 0) {
      const cities = citiesData.data.map((i) => i.city.toLowerCase());
      if (cities.includes(value.toLowerCase())) {
        setCityVerified(true);
        return;
      }
    }
    setCityVerified(false);
  };

  const validateRegion = async (value: string) => {
    if (regionsData && regionsData.data && regionsData.data.length > 0) {
      const regions = regionsData.data.map((i) => i.region.toLowerCase());
      if (regions.includes(value.toLowerCase())) {
        setRegionVerified(true);
        return;
      }
    }
    setRegionVerified(false);
  };

  const validateCountry = async (value: string) => {
    if (countriesData && countriesData.data && countriesData.data.length > 0) {
      const countries = countriesData.data.map((i) => i.country.toLowerCase());
      if (countries.includes(value.toLowerCase())) {
        setCountryVerified(true);
        return;
      }
    }
    setCountryVerified(false);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    newPostActions.setField({ key: name as keyof PostSchema, value });
    if (name === 'country') {
      if (value === '') {
        newPostActions.setField({ key: 'region',  value: '' });
        newPostActions.setField({ key: 'city',  value: '' });
      }
      validateCountry(value);
    }

    if (name === 'region') {
      if (value === '') {
        newPostActions.setField({ key: 'city', value: '' });
      }
      validateRegion(value);
    }
    if(name === 'city') validateCity(value);
  };


  const handleClickDropdownCountry = (value: string) => {
    const countries = countriesData.data.map((i) => i.country);
    const checkCountry = countries.find(
      (i) => i.toLowerCase() === value.toLowerCase(),
    );
    if (checkCountry) {
      newPostActions.setField({ key: 'country', value: checkCountry });
      validateCountry(checkCountry);
    }
  };

  const handleClickDropdownRegion = (value: string) => {
    const regions = regionsData.data.map((i) => i.region);
    const checkRegion = regions.find(
      (i) => i.toLowerCase() === value.toLowerCase(),
    );
    if (checkRegion) {
      newPostActions.setField({ key: 'region', value: checkRegion });
      validateRegion(checkRegion);
    }
  };

  const handleClickDropdownCity = (value: string) => {
    const cities = citiesData.data.map((i) => i.city);
    const checkCity = cities.find(
      (i) => i.toLowerCase() === value?.toLowerCase(),
    );
    if (checkCity) {
      newPostActions.setField({ key: 'city', value: checkCity });
      validateCity(checkCity);
    }
  };

  return (
    <>
      <div className="w-full relative flex flex-col items-start mb-3">
        <Input
          placeholder="Страна"
          name="country"
          label="Страна"
          value={formFields.country}
          onChange={handleChange}
          tabIndex={1}
        />
        {formFields?.country?.length >= 0 &&
          countriesData?.data &&
          !countryVerified &&
          countriesData?.data.length > 0 && (
            <AreaDropdown
              tabIndex={2}
              entries={countriesData.data}
              handleClickDropdownEntry={handleClickDropdownCountry}
            />
          )}
      </div>
      {formFields?.country && (
        <div className="w-full relative flex flex-col items-start mb-3">
          <Input
            placeholder="Регион"
            name="region"
            label="Регион"
            value={formFields.region}
            onChange={handleChange}
            tabIndex={1}
          />
          {formFields?.region.length > 0 &&
            !regionVerified &&
            regionsData.data &&
            regionsData.data.length > 0 && (
              <AreaDropdown
                tabIndex={2}
                entries={regionsData.data}
                handleClickDropdownEntry={handleClickDropdownRegion}
              />
            )}
        </div>
      )}
      {formFields?.country && formFields?.region && (
        <div className="w-full relative flex flex-col items-start mb-3">
          <Input
            label="Город"
            placeholder="Город"
            name="city"
            value={formFields.city}
            onChange={handleChange}
            tabIndex={1}
          />
          {formFields?.city.length > 0 &&
            !cityVerified &&
            citiesData.data &&
            citiesData.data.length > 0 && (
              <AreaDropdown
                tabIndex={2}
                entries={citiesData.data}
                handleClickDropdownEntry={handleClickDropdownCity}
              />
            )}
        </div>
      )}
    </>
  );
};

export default AreaSelectionInput;
