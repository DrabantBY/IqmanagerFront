import { Field, useField } from 'formik';
import { useTranslation } from 'next-i18next';
import { ChangeEvent, useState } from 'react';
import CustomFormikInputField from './CustomFormikInputField';
import { useFormikContext } from 'formik';
import useDebounce from '../../../../hooks/useDebounce';
import {
  useGetCitiesQuery,
  useGetCountriesQuery,
  useGetRegionsQuery,
} from '../../../../store/api/iqmApi';
import { AreaDropdown } from '../../LanguageAndLocation/AreaDropdown';
const FormikAreaSelectionField = (props: {
  countryFieldName: string;
  regionFieldName: string;
  cityFieldName: string;
}) => {
  const [country, countryMeta, countryHelpers] = useField(
    props.countryFieldName,
  );
  const [region, regionMeta, regionHelpers] = useField(props.regionFieldName);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [city, _, cityHelpers] = useField(props.cityFieldName);

  const debounceValue = 250;
  const debouncedUserCountry = useDebounce(country.value, debounceValue);
  const debouncedUserRegion = useDebounce(region.value, debounceValue);
  const debouncedUserCity = useDebounce(city.value, debounceValue);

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

  const { setFieldValue } = useFormikContext();
  // DATA VERIFICATION ========================================
  const validateCity = async (value:string) => {
    if (citiesData && citiesData.data && citiesData.data.length > 0) {
      const cities = citiesData.data.map((i) => i.city.toLowerCase());
      if (cities.includes(value?.toLowerCase())) {
        setCityVerified(true);
        return;
      }
    }
    setCityVerified(false);

    const errorMessage = t('city-not-found');
    return errorMessage;
  };

  const validateRegion = async (value:string) => {
    if (regionsData && regionsData.data && regionsData.data.length > 0) {
      const regions = regionsData.data.map((i) => i.region.toLowerCase());
      if (regions.includes(value?.toLowerCase())) {
        setRegionVerified(true);
        return;
      }
    }
    setRegionVerified(false);

    const errorMessage = t('region-not-found');
    return errorMessage;
  };
  const validateCountry = async (value: string) => {
    if (countriesData && countriesData.data && countriesData.data.length > 0) {
      const countries = countriesData.data.map((i) => i.country.toLowerCase());
      if (countries.includes(value?.toLowerCase())) {
        setCountryVerified(true);
        return;
      }
    }
    setCountryVerified(false);
    const errorMessage = t('country-not-found');
    return errorMessage;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFieldValue(name, value);
    if (name === 'country') {
      validateCountry(value);
    }
    if(name === 'region') {
      validateRegion(value);
    }
    if(name === 'city') {
      validateCity(value);
    }
  };

  const handleClickDropdownCountry = (value: string) => {
    validateCountry(value);
    countryHelpers.setValue(value);
    regionHelpers.setValue('');
    cityHelpers.setValue('');
  };
  const handleClickDropdownRegion = (value: string) => {
    validateRegion(value);
    regionHelpers.setValue(value);
    cityHelpers.setValue('');
  };

  const handleClickDropdownCity = (value: string) => {
    validateCity(value);
    cityHelpers.setValue(value);
  };

  const { t } = useTranslation('modals');

  return (
    <>
      <div className="w-full relative flex flex-col items-start mb-3">
        <Field
          component={CustomFormikInputField}
          name={props.countryFieldName}
          label={t('country')}
          onChange={handleChange}
          showIndicator={true}
          tabIndex={1}
        />
        {country?.value?.length >= 0 &&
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
      {!countryMeta.error && country.value && (
        <div className="w-full relative flex flex-col items-start mb-3">
          <Field
            component={CustomFormikInputField}
            name={props.regionFieldName}
            label={t('region')}
            onChange={handleChange}
            showIndicator={true}
            tabIndex={1}
          />
          {region?.value?.length > 0 &&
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
      {!regionMeta.error &&
        country.value &&
        region.value && (
          <div className="w-full relative flex flex-col items-start mb-3">
            <Field
              component={CustomFormikInputField}
              name={props.cityFieldName}
              label={t('city')}
              onChange={handleChange}
              showIndicator={true}
              tabIndex={1}
            />
            {city?.value?.length > 0 &&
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

export default FormikAreaSelectionField;
