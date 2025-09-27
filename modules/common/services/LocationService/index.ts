import { LocationApiService } from './LocationApiService';

export class LocationService {
  static loadCountry(country: string) {
    return LocationApiService.fetchCountryList(country);
  }

  static loadRegion(region: string, countryId: string | number) {
    return LocationApiService.fetchRegionList(region, countryId);
  }

  static loadCity(city: string, regionId: string | number) {
    return LocationApiService.fetchCityList(city, regionId);
  }
}
