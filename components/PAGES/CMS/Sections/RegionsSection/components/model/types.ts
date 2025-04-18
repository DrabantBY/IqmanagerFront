export interface City {
  cityId: number;
  cityName: string;
  regionId: number;
  regionName: string;
  countryId: number;
  countryName: string;
}

export type GetAllCitiesResponce = {
  cities: City[];
  size: number;
}

export type GetAllCitiesParams = {
  page: number;
  size: number;
}
