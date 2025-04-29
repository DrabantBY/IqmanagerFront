import { Post } from '../../../../../../store/Posts/postsSlice';
import { performerApi } from '../../../../../../store/api/performerApi';

interface PostResponce {
  posts: Post[];
  size: number;
}

const backofficeMyPosts = performerApi.injectEndpoints({
  endpoints: (build) => ({
    getMyPosts: build.query<PostResponce, { page?: number; size?: number }>({
      query: (arg) => ({
        url: '/api/myPosts',
        method: 'GET',
        params: { page: arg.page ?? 0, size: arg.size ?? 10 },
      }),
    }),
    deletePost: build.mutation<Post[], number>({
      query: (id) => ({
        url: `/api/deletePost/${id}`,
        method: 'DELETE',
        responseHandler: (res) => res.text(),
      }),
    }),
    switchToHiddenPost: build.mutation<Post[], number>({
      query: (id) => ({
        url: `/api/switchToHiddenStatus/${id}`,
        method: 'PUT',
        responseHandler: (res) => res.text(),
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetMyPostsQuery,
  useDeletePostMutation,
  useSwitchToHiddenPostMutation,
} = backofficeMyPosts;
