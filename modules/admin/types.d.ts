export namespace AdminTypes {
  type PopularPost = {
    id: number;
    name: string;
    stars: number;
    price: number;
    imageKey: string;
  };
  type PopularPostBody = {
    postId: number | string;
    serialNumber: number | string;
  };
}
