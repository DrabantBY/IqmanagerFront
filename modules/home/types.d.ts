export namespace HomeTypes {
  type PopularCategory = {
    id: number;
    idParent: number;
    itsEnd: boolean;
    image: string;
    categoryNames: string;
    blurImage: string | null;
    hidden: boolean;
    history: string | null;
    serialNumber: number;
    title: string | null;
    template: string | null;
  };

  type PopularStar = {
    id: number;
    name: string;
    title: string;
    image: string;
    blurImage: string;
    address: string;
    views: number;
    like: boolean;
    stars: number;
    star: boolean;
    lowPrice: boolean;
    price: number;
    currency: string;
    paymentType: string;
    status: string;
  };
}
