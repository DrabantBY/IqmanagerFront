import type { CommonType } from '@common/types';

import { API } from '@common/const';
import { ApiService } from '@common/services';

export class LocationApiService {
  static async fetchCountryList(country: string) {
    const response = await ApiService.get(API.CLIENT.LOCATION.COUNTRY(country));

    return (await response.json()) as CommonType.Country[];
  }

  static async fetchRegionList(region: string, countryId: string | number) {
    const response = await ApiService.get(
      API.CLIENT.LOCATION.REGION(region, countryId),
    );

    return (await response.json()) as CommonType.Region[];
  }

  static async fetchCityList(city: string, regionId: string | number) {
    const response = await ApiService.get(
      API.CLIENT.LOCATION.CITY(city, regionId),
    );

    return (await response.json()) as CommonType.City[];
  }
}
