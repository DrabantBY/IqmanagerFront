export interface City {
  cityId: number;
  cityName: string;
  regionId: number;
  regionName: string;
  countryId: number;
  countryName: string;
}

export interface GetAllCitiesResponce {
  cities: City[];
  size: number;
}

export interface GetAllCitiesParams {
  page: number;
  size: number;
}
