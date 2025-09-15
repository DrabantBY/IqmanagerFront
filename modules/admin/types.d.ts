export namespace AdminTypes {
  type PopularPost = {
    id: number;
    name: string;
    stars: number;
    price: number;
    serialNumber: number;
    imageKey: string;
  };

  type PopularPostBody = {
    postId: number | string;
    serialNumber: number | string;
  };

  type Post = {
    id: number;
    name: string;
    performer: string;
    phone: string;
    region: string;
    country: string;
    category: string;
    hasContract: boolean;
    lowPrice: boolean;
    star: boolean;
    likeIq: boolean;
    status: string;
    blocked: boolean;
    dateCreation: string;
    dateEdit: string;
    mainImage: string;
    imagesSet: { id: number; path: string }[];
    videoSet: [];
    pdfSet: [];
  };

  type PostFilter = {
    id: string;
    category: string;
    performer: string;
    phone: string;
    country: string;
    region: string;
    blocked: string;
    contract: string;
    status: string;
    page: string;
    size: string;
  };

  type Banner = {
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

  type Feedback = {
    date: string;
    id: number;
    postId: number;
    stars: number;
    text: null | string;
    username: string;
  };

  type FeedbackFilter = { page: string; size: string };

  type Category = {
    id: number;
    idParent: number;
    serialNumber: number;
    itsEnd: boolean;
    hidden: boolean;
    image: string | null;
    blurImage: string | null;
    metaTitle: string | null;
    metaDescription: string | null;
    categoryNames: string;
    title: string | null;
    history: string | null;
    template: string | null;
  };
}
