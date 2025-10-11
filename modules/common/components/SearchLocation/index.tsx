import { memo, useState, useEffect, useCallback } from 'react';

import { LocationService } from '@common/services';

import { SearchCountry } from './SearchCountry';
import { SearchRegion } from './SearchRegion';
import { SearchCity } from './SearchCity';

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
        <SearchCountry
          name="country"
          placeholder="Страна"
          value={country}
          changeId={setCountryId}
        />

        <SearchRegion
          name="region"
          placeholder="Регион"
          value={region}
          countryId={locationIds.countryId}
          changeId={setRegionId}
        />

        <SearchCity
          name="city"
          placeholder="Город"
          value={city}
          regionId={locationIds.regionId}
        />
      </>
    );
  },
);
