import { performerApi } from '../../../store/api/performerApi';

const videoApiPerformer = performerApi.injectEndpoints({
  endpoints: (build) => ({
    uploadVideo: build.mutation<
      void,
      { postId: number; file: File; preview?: File }
    >({
      query: ({ postId, file, preview }) => {
        const formData = new FormData();
        formData.append('postId', String(postId));
        formData.append('key', file);
        if (preview) {
          formData.append('preview', preview);
        }
        return {
          url: '/api/video',
          method: 'POST',
          body: formData,
        };
      },
    }),
    deleteVideo: build.mutation<void, { key: string; postId: number }>({
      query: ({ key, postId }) => ({
        url: `/api/video?key=${key}&postId=${postId}`,
        method: 'DELETE',
      }),
    }),
    uploadVideoPreview: build.mutation<
      void,
      { videoId: number; preview: File }
    >({
      query: ({ videoId, preview }) => {
        const formData = new FormData();
        formData.append('videoId', String(videoId));
        formData.append('preview', preview);
        return {
          url: '/api/preview',
          method: 'POST',
          body: formData,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useUploadVideoMutation,
  useDeleteVideoMutation,
  useUploadVideoPreviewMutation,
} = videoApiPerformer;
