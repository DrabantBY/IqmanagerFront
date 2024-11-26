import { Field, useField } from "formik";
import { useTranslation } from "next-i18next";
import { useEffect, useState } from "react";
import CustomFormikInputField from "./CustomFormikInputField";
import { useFormikContext } from "formik";
import useDebounce from "../../../../hooks/useDebounce";
import {
  useGetCitiesQuery,
  useGetCountriesQuery,
  useGetRegionsQuery,
} from "../../../../store/api/iqmApi";
import { AreaDropdown } from "../../LanguageAndLocation/AreaDropdown";
const FormikAreaSelectionField = (props: {
  countryFieldName: string;
  regionFieldName: string;
  cityFieldName: string;
}) => {
  const [country, countryMeta, countryHelpers] = useField(
    props.countryFieldName
  );
  const [region, regionMeta, regionHelpers] = useField(props.regionFieldName);
  const [city, cityMeta, cityHelpers] = useField(props.cityFieldName);

  const debounceValue = 250;
  const debouncedUserCountry = useDebounce(country.value, debounceValue);
  const debouncedUserRegion = useDebounce(region.value, debounceValue);
  const debouncedUserCity = useDebounce(city.value, debounceValue);

  // const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  // const [showRegionDropdown, setShowRegionDropdown] = useState(false);
  // const [showCityDropdown, setShowCityDropdown] = useState(false);

  const [countryVerified, setCountryVerified] = useState(false);
  const [regionVerified, setRegionVerified] = useState(false);
  const [cityVerified, setCityVerified] = useState(false);

  // DATA FETCHING
  const countriesData = useGetCountriesQuery(
    debouncedUserCountry.toLowerCase(),
    {
      skip: !debouncedUserCountry,
    }
  );
  const regionsData = useGetRegionsQuery(
    {
      parentId:
        countriesData.data &&
        countriesData.data[0] &&
        countriesData.data[0].id.toString() // check for zero-id
          ? countriesData.data[0].id
          : null,
      region: debouncedUserRegion.toLowerCase(),
    },
    {
      skip: !debouncedUserRegion,
    }
  );
  const citiesData = useGetCitiesQuery(
    {
      parentId:
        regionsData.currentData &&
        regionsData.data[0] &&
        regionsData.data[0].id.toString()
          ? regionsData.data[0].id
          : null,
      city: debouncedUserCity.toLowerCase(),
    },
    {
      skip: !debouncedUserCity,
    }
  );

  const { setFieldValue } = useFormikContext();
  // DATA VERIFICATION ========================================
  const validateCity = async () => {
    if (citiesData && citiesData.data && citiesData.data.length > 0) {
      const cities = citiesData.data.map((i) => i.city.toLowerCase());
      if (cities.includes(city.value.toLowerCase())) {
        setCityVerified(true);
        return;
      }
    }
    setCityVerified(false);

    const errorMessage = t("city-not-found");
    return errorMessage;
  };
  useEffect(() => {
    if (!citiesData || !citiesData.data) {
      return;
    }
    const cities = citiesData.data.map((i) => i.city);
    const checkCity = cities.find(
      (i) => i.toLowerCase() === city.value.toLowerCase()
    );
    if (checkCity) {
      setFieldValue(props.cityFieldName, checkCity);
    }
  }, [citiesData, city.value, props.cityFieldName, setFieldValue]);

  const validateRegion = async () => {
    // let errorMessage;
    if (regionsData && regionsData.data && regionsData.data.length > 0) {
      const regions = regionsData.data.map((i) => i.region.toLowerCase());
      if (regions.includes(region.value.toLowerCase())) {
        setRegionVerified(true);
        return;
      }
    }
    setRegionVerified(false);

    const errorMessage = t("region-not-found");
    return errorMessage;
  };
  useEffect(() => {
    if (!regionsData || !regionsData.data) {
      return;
    }
    const regions = regionsData.data.map((i) => i.region);
    const checkRegion = regions.find(
      (i) => i.toLowerCase() === region.value.toLowerCase()
    );
    if (checkRegion) {
      setFieldValue(props.regionFieldName, checkRegion);
    }
  }, [props.regionFieldName, region.value, regionsData, setFieldValue]);

  const validateCountry = async () => {
    // let errorMessage;

    if (countriesData && countriesData.data && countriesData.data.length > 0) {
      const countries = countriesData.data.map((i) => i.country.toLowerCase());
      if (countries.includes(country.value.toLowerCase())) {
        setCountryVerified(true);
        return;
      }
    }
    setCountryVerified(false);
    const errorMessage = t("country-not-found");
    return errorMessage;
  };
  useEffect(() => {
    if (!countriesData || !countriesData.data) {
      return;
    }
    const countries = countriesData.data.map((i) => i.country);
    const checkCountry = countries.find(
      (i) => i.toLowerCase() === country.value.toLowerCase()
    );
    if (checkCountry) {
      setFieldValue(props.countryFieldName, checkCountry);
    }
  }, [countriesData, country.value, props.countryFieldName, setFieldValue]);

  const handleClickDropdownCountry = (value: string) => {
    countryHelpers.setValue(value);
  };
  const handleClickDropdownRegion = (value: string) => {
    regionHelpers.setValue(value);
  };
  const handleClickDropdownCity = (value: string) => {
    cityHelpers.setValue(value);
  };

  const { t } = useTranslation("modals");

  return (
    <>
      <div className="w-full relative flex flex-col items-start mb-3">
        <Field
          component={CustomFormikInputField}
          name={props.countryFieldName}
          label={t("country")}
          validate={validateCountry}
          showIndicator={true}
          tabIndex={1}
        />
        {country.value.length >= 0 &&
          countriesData.data &&
          !countryVerified &&
          // countryMeta.error &&
          countriesData.data.length > 0 && (
            <AreaDropdown
              tabIndex={2}
              // setShowEntriesDropdown={setShowCountryDropdown}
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
            label={t("region")}
            validate={validateRegion}
            showIndicator={true}
            tabIndex={1}
          />
          {region.value.length > 0 &&
            // regionMeta.error &&
            !regionVerified &&
            regionsData.data &&
            regionsData.data.length > 0 && (
              <AreaDropdown
                tabIndex={2}
                // setShowEntriesDropdown={setShowRegionDropdown}
                entries={regionsData.data}
                handleClickDropdownEntry={handleClickDropdownRegion}
              />
            )}
        </div>
      )}
      {!regionMeta.error &&
        // !countryMeta.error &&
        country.value &&
        region.value && (
          <div className="w-full relative flex flex-col items-start mb-3">
            <Field
              component={CustomFormikInputField}
              name={props.cityFieldName}
              label={t("city")}
              validate={validateCity}
              showIndicator={true}
              tabIndex={1}
            />
            {city.value.length > 0 &&
              cityMeta.error &&
              !cityVerified &&
              citiesData.data &&
              citiesData.data.length > 0 && (
                <AreaDropdown
                  tabIndex={2}
                  // setShowEntriesDropdown={setShowCityDropdown}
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
