export namespace AdminPopularType {
  type Data = {
    id: number;
    name: string;
    stars: number;
    price: number;
    serialNumber: number;
    imageKey: string;
  };

  type RequestBody = {
    postId: number | string;
    serialNumber: number | string;
  };
}
