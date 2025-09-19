export namespace AdminFeedbackType {
  type Data = {
    date: string;
    id: number;
    postId: number;
    stars: number;
    text: null | string;
    username: string;
  };

  type Filters = { page: string; size: string };

  type FetchResponse = {
    feedbacks: Data[];
    total: number;
  };
}
