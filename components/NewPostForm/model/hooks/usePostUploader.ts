import { 
  useDeleteImageFromPostMutation,
  useDeleteMainImageMutation,
  useDeletePdfFromPostMutation,
  useUploadFilesMutation, 
  useUploadMainImageMutation,
  useUploadPdfSetMutation,
} from "components/NewPostForm/api/newPostFormApi";
import { useDeleteVideoMutation, useUploadVideoMutation, useUploadVideoPreviewMutation } from "components/VideoPlayer/api/VideoApiPerformer";
import { UploadRequest } from "../types/post";

interface UploadParams {
  postId: number;
  mainImage: File | null;
  images: File[];
  pdfs: File[];
  pdfsToBeDeleted: number[];
  imagesToBeDeleted: { imageId: number; keyImage: string }[];
  videosUploaded: { video: File; preview?: File }[];
  videoKeys: string[];
  videoPreviewUploaded: { videoId: number; preview: File }[];
}

export const usePostUploader = () => {
  const [uploadImages] = useUploadFilesMutation();
  const [uploadMainImage] = useUploadMainImageMutation();
  const [uploadPdfSet] = useUploadPdfSetMutation();
  const [uploadVideo] = useUploadVideoMutation();
  const [uploadVideoPreview] = useUploadVideoPreviewMutation();
  const [deleteVideo] = useDeleteVideoMutation();
  const [deleteImageFromPost] = useDeleteImageFromPostMutation();
  const [deletePdfFromPost] = useDeletePdfFromPostMutation();
  const [deleteMainImage] = useDeleteMainImageMutation();

  const uploadAll = async ({
    postId,
    mainImage,
    images,
    pdfs,
    pdfsToBeDeleted,
    imagesToBeDeleted,
    videosUploaded,
    videoKeys,
    videoPreviewUploaded,
  }: UploadParams): Promise<{ hasErrors: boolean }> => {
    const uploadRequests: UploadRequest[] = [];

    // MAIN IMAGE
    if (!mainImage) {
      uploadRequests.push(deleteMainImage({ postId }).catch(console.error));
    } else {
      const formData = new FormData();
      formData.append('mainImage', mainImage);
      formData.append('id', postId.toString());
      uploadRequests.push(uploadMainImage(formData).unwrap().catch(console.error));
    }

    // ADDITIONAL IMAGES
    if (images.length > 0) {
      const formData = new FormData();
      images.forEach((file) => formData.append('images', file));
      formData.append('id', postId.toString());
      uploadRequests.push(uploadImages(formData).unwrap().catch(console.error));
    }

    // IMAGES TO DELETE
    imagesToBeDeleted.forEach(({ imageId, keyImage }) => {
      uploadRequests.push(
        deleteImageFromPost({ postId, imageId, keyImage }).catch(console.error),
      );
    });

    // VIDEOS
    videosUploaded.forEach(({ video, preview }) => {
      uploadRequests.push(
        uploadVideo({ postId, file: video, preview }).catch(console.error),
      );
    });

    // VIDEO PREVIEWS
    videoPreviewUploaded.forEach((previewItem) => {
      uploadRequests.push(uploadVideoPreview(previewItem).catch(console.error));
    });

    // VIDEOS TO DELETE
    videoKeys.forEach((key) => {
      uploadRequests.push(deleteVideo({ postId, key }).catch(console.error));
    });

    // PDF FILES
    if (pdfs.length > 0) {
      const formData = new FormData();
      pdfs.forEach((pdf) => formData.append('pdf', pdf));
      formData.append('id', postId.toString());
      uploadRequests.push(uploadPdfSet(formData).unwrap().catch(console.error));
    }

    // PDF TO DELETE
    pdfsToBeDeleted.forEach((pdfId) => {
      uploadRequests.push(deletePdfFromPost({ postId, pdfId }).catch(console.error));
    });

    const results = await Promise.allSettled(uploadRequests);
    const hasErrors = results.some((res) => res.status === 'rejected');
    return { hasErrors };
  };

  return { uploadAll };
};
