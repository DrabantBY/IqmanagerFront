export namespace SearchType {
  type Params = {
    request: string;
    page?: string;
    quantity?: string;
    min?: string;
    max?: string;
    stars?: string;
    order?: string;
    date?: string;
    signal?: AbortSignal | null;
  };
}
