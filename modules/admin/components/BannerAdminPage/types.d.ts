export namespace AdminBannerType {
  type Data = {
    id: number;
    bannerVisible: boolean;
    title: string | null;
    tagline: string | null;
    linkPresence: boolean;
    linkAddress: string | null;
    linkInscription: string | null;
    serialNumber: number;
    bannerBackgroundImage: string | null;
  };
}
