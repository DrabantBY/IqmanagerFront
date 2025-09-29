import { memo, useState, useEffect, useCallback } from 'react';

import {
  SearchCityField,
  SearchCountryField,
  SearchRegionField,
} from '@common/ui';

import { LocationService } from '@common/services';

type SearchLocationProps = {
  country: string;
  region: string;
  city: string;
};

export const SearchLocation = memo(
  ({ country, region, city }: SearchLocationProps) => {
    const [locationIds, setLocationIds] = useState({
      countryId: 0,
      regionId: 0,
    });

    const setCountryId = useCallback(
      (countryId: number) =>
        setLocationIds((prevState) => ({ ...prevState, countryId })),
      [],
    );

    const setRegionId = useCallback(
      (regionId: number) =>
        setLocationIds((prevState) => ({ ...prevState, regionId })),
      [],
    );

    useEffect(() => {
      LocationService.loadCountry(country)
        .then((data) => LocationService.loadRegion(region, data[0].id))
        .then((data) =>
          setLocationIds({
            countryId: data[0].country_id,
            regionId: data[0].id,
          }),
        );
    }, [country, region]);

    return (
      <>
        <SearchCountryField name="c" value={country} placeholder="Страна" />

        <SearchRegionField
          name="r"
          value={region}
          countryId={locationIds.countryId}
          placeholder="Регион"
        />

        <SearchCityField
          name="city"
          value={city}
          regionId={locationIds.regionId}
          placeholder="Город"
        />
      </>
    );
  },
);
