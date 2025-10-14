export namespace PostsType {
  type QueryParams = {
    id: string;
    idParent?: string;
    country: string;
    region: string;
    city: string;
    page?: string;
    quantity?: string;
    search?: string;
    min?: string;
    max?: string;
    order?: string;
    startDate?: string;
    endDate?: string;
  };
}
