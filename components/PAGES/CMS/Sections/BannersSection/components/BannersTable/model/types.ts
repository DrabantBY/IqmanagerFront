export interface getAllBannersParamsI {
  page: number;
  size: number;
}

export interface BannerDTO {
  bannerBackgroundImage: string | null;
  bannerVisible: boolean;
  linkAddress: string;
  linkInscription: string;
  linkPresence: boolean;
  serialNumber: number;
  title: string;
}

export interface BannerI {
  id: number;
  bannerBackgroundImage: string;
  bannerVisible: boolean;
  linkAddress: string;
  linkInscription: string;
  linkPresence: boolean;
  serialNumber: number;
  title: string;
}
