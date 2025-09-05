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
    status: string;
    blocked: boolean;
    dateCreation: string;
    dateEdit: string;
  };

  type PostResponse = {
    post: Post[];
    size: number;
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
}
