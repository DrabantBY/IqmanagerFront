import { useField, useFormikContext } from 'formik';
import { useEffect, useState } from 'react';
import useDebounce from '../../../../../../hooks/useDebounce';
import { useGetCountriesQuery, useGetRegionsQuery } from '../../../../../../store/api/iqmApi';
import { AreaDropdown } from '../../../../../Modal/LanguageAndLocation/AreaDropdown';
import FormicTextField from '../../Formic/FormicTextField';

const SelectCountryAndRegionField = ({ countryFieldName, regionFieldName }) => {
  const [country, countryMeta, countryHelpers] = useField(countryFieldName);
  const [region, regionMeta, regionHelpers] = useField(regionFieldName);

  const debounceValue = 250;
  const debouncedUserCountry = useDebounce(country.value, debounceValue);
  const debouncedUserRegion = useDebounce(region.value, debounceValue);

  const [countryVerified, setCountryVerified] = useState(false);
  const [regionVerified, setRegionVerified] = useState(false);

  const countriesData = useGetCountriesQuery(
    debouncedUserCountry?.toLowerCase(),
    {
      skip: !debouncedUserCountry,
    },);
  const regionsData = useGetRegionsQuery(
      {
        parentId:
          countriesData.data &&
          countriesData.data[0] &&
          countriesData.data[0].id.toString()
            ? countriesData.data[0].id
            : null,
        region: debouncedUserRegion?.toLowerCase(),
      },
      {
        skip: !debouncedUserRegion,
      },
    );

  const { setFieldValue } = useFormikContext();


  useEffect(() => {
    if (countriesData.data) {
      const foundCountry = countriesData.data.find(c => c.country.toLowerCase() === country.value.toLowerCase());
      if (foundCountry) {
        setCountryVerified(true);
        setFieldValue(countryFieldName, foundCountry.country);
      } else {
        setCountryVerified(false);
      }
    }
  }, [countriesData, country.value, setFieldValue, countryFieldName]);

  useEffect(() => {
    if (regionsData.data) {
      const foundRegion = regionsData.data.find(r => r.region.toLowerCase() === region.value.toLowerCase());
      if (foundRegion) {
        setRegionVerified(true);
        setFieldValue(regionFieldName, foundRegion.region);
      } else {
        setRegionVerified(false);
      }
    }
  }, [regionsData, region.value, setFieldValue, regionFieldName]);

  const handleClickDropdownCountry = (value) => {
    countryHelpers.setValue(value);
    regionHelpers.setValue('');
  };

  const handleClickDropdownRegion = (value) => {
    regionHelpers.setValue(value);
  };

  return (
    <>
      <div className="border flex gap-3 justify-between items-center p-2 relative">
        <label htmlFor={countryFieldName}>Страна</label>
        <FormicTextField
          size="small"
          name={countryFieldName}
          label="Страна"
        />
        {country.value && 
        countriesData.data &&
        !countryVerified && (
            <AreaDropdown
              tabIndex={2}
              entries={countriesData.data}
              handleClickDropdownEntry={handleClickDropdownCountry}
            />
        )}
      </div>
      {countryVerified && (<div className="border flex gap-3 justify-between items-center p-2 relative">
          <label htmlFor={regionFieldName}>Регион</label>
          <FormicTextField
            size="small"
            name={regionFieldName}
            label="Регион"
          />
          {region.value && 
          regionsData.data &&
          !regionVerified && (
            <AreaDropdown
              tabIndex={2}
              entries={regionsData.data}
              handleClickDropdownEntry={handleClickDropdownRegion}
            />
          )}
      </div>)}
    </>
  );
};

export default SelectCountryAndRegionField;
