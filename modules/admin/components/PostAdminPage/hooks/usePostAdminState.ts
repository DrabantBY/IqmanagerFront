import type { ChangeEvent, FormEvent, MouseEvent } from 'react';

import type { PostType } from '@common/types';
import type { STATUS_TYPE_ENUM } from '@common/enums';
import type { AdminPostType } from '../types';

import { useCallback, useEffect, useState } from 'react';

import { ALERT_MESSAGES, DEFAULT_PAGE, DEFAULT_QUANTITY } from '@common/const';
import { useShowAlert, useLoadingStart } from '@common/hooks';

import { POST_FILTER_FORM_VALUE, VIDEO_FILE_SIZE } from '../const';
import { PostAdminService } from '../services';

export const usePostAdminState = () => {
  const [params, setParams] = useState<Partial<AdminPostType.Filters>>({
    page: `${DEFAULT_PAGE}`,
    size: `${DEFAULT_QUANTITY}`,
  });
  const [state, setState] = useState<AdminPostType.Data[]>([]);
  const [total, setTotal] = useState<number>(0);

  const { showAlertSuccess, showAlertError, showAlertInfo } = useShowAlert();
  const startLoading = useLoadingStart();

  const upsertPartProps = useCallback(
    (id: number, chunk: Partial<AdminPostType.Description>) => {
      setState((prevState) =>
        prevState.map((item) =>
          item.id === id
            ? {
                ...item,
                ...chunk,
              }
            : item,
        ),
      );
    },
    [],
  );

  const loadList = useCallback(
    async (params: Partial<AdminPostType.Filters>) => {
      try {
        const { post, size } = await PostAdminService.loadList(params);
        setState(post);
        setTotal(size);
      } catch {
        showAlertError(ALERT_MESSAGES.FETCH_ERROR);
      }
    },
    [showAlertError, ALERT_MESSAGES],
  );

  useEffect(() => {
    loadList(params);
  }, [loadList, params]);

  const submitFilter = useCallback(
    (value: Partial<AdminPostType.Filters>) => {
      setParams((prevParams) => ({
        ...prevParams,
        ...value,
        page: `${DEFAULT_PAGE}`,
      }));
    },
    [DEFAULT_PAGE],
  );

  const resetFilter = useCallback(
    () =>
      setParams((prevParams) => ({
        ...prevParams,
        ...POST_FILTER_FORM_VALUE,
        page: `${DEFAULT_PAGE}`,
      })),
    [POST_FILTER_FORM_VALUE],
  );

  const onPageChange = useCallback((_: MouseEvent | null, value: number) => {
    setParams((prevParams) => ({ ...prevParams, page: `${value}` }));
  }, []);

  const upsertBlock = useCallback(
    async (id: string | number) => {
      try {
        await PostAdminService.upsertBlock(id);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === id ? { ...item, blocked: !item.blocked } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const upsertBudget = useCallback(
    async (id: string | number) => {
      try {
        await PostAdminService.upsertBudget(id);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === id ? { ...item, lowPrice: !item.lowPrice } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const upsertStar = useCallback(
    async (id: string | number) => {
      try {
        await PostAdminService.upsertStar(id);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === id ? { ...item, star: !item.star } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const upsertLike = useCallback(
    async (id: string | number) => {
      try {
        await PostAdminService.upsertLike(id);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === id ? { ...item, likeIq: !item.likeIq } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const upsertStatus = useCallback(
    async (id: string | number, status: STATUS_TYPE_ENUM) => {
      try {
        await PostAdminService.upsertStatus(id, status);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === id ? { ...item, status } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const upsertOwner = useCallback(
    async (e: FormEvent<HTMLFormElement>, postId: string | number) => {
      try {
        e.preventDefault();
        const { value } = e.currentTarget.elements['ownerId'];
        const performer = await PostAdminService.upsertOwner(postId, value);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === postId ? { ...item, performer } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, ALERT_MESSAGES],
  );

  const upsertMainImage = useCallback(
    async ({ target }: ChangeEvent<HTMLInputElement>, id: string | number) => {
      if (!target.files || target.files.length === 0) {
        showAlertInfo('Данные не выбраны');
        return;
      }

      const formData = new FormData();
      formData.set('mainImage', target.files[0]);

      try {
        const mainImage = await PostAdminService.upsertMainImage(id, formData);

        setState((prevState) =>
          prevState.map((item) =>
            item.id === id ? { ...item, mainImage } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, showAlertInfo, ALERT_MESSAGES],
  );

  const deleteMainImage = useCallback(
    async (id: string | number) => {
      try {
        await PostAdminService.deleteMainImage(id);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === id ? { ...item, mainImage: 'null' } : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.DELETE_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [showAlertError, showAlertError, ALERT_MESSAGES],
  );

  const upsertImages = useCallback(
    async ({ target }: ChangeEvent<HTMLInputElement>, id: string | number) => {
      if (!target.files || target.files.length === 0) {
        showAlertInfo('Данные не выбраны');
        return;
      }

      const formData = new FormData();
      for (const file of target.files) {
        formData.append('image', file);
      }

      try {
        const images = await PostAdminService.upsertImages(id, formData);

        setState((prevState) =>
          prevState.map((item) =>
            item.id === id
              ? { ...item, imagesSet: [...item.imagesSet, ...images] }
              : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, showAlertInfo, ALERT_MESSAGES],
  );

  const deleteImage = useCallback(
    async (postId: string | number, imageId: string | number) => {
      try {
        await PostAdminService.deleteImage(postId, imageId);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === postId
              ? {
                  ...item,
                  imagesSet: item.imagesSet.filter((img) => img.id !== imageId),
                }
              : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.DELETE_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [showAlertError, showAlertError, ALERT_MESSAGES],
  );

  const upsertDocs = useCallback(
    async ({ target }: ChangeEvent<HTMLInputElement>, id: string | number) => {
      if (!target.files || target.files.length === 0) {
        showAlertInfo('Данные не выбраны');
        return;
      }

      const formData = new FormData();
      for (const file of target.files) {
        formData.append('pdf', file);
      }

      try {
        const docs = await PostAdminService.upsertDocs(id, formData);

        setState((prevState) =>
          prevState.map((item) =>
            item.id === id
              ? { ...item, pdfSet: [...item.pdfSet, ...docs] }
              : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, showAlertInfo, ALERT_MESSAGES],
  );

  const deleteDoc = useCallback(
    async (postId: string | number, docId: string | number) => {
      try {
        await PostAdminService.deleteDoc(postId, docId);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === postId
              ? {
                  ...item,
                  pdfSet: item.pdfSet.filter((doc) => doc.id !== docId),
                }
              : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.DELETE_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [showAlertError, showAlertError, ALERT_MESSAGES],
  );

  const upsertVideoFile = useCallback(
    ({ target }: ChangeEvent<HTMLInputElement>, id: string | number) => {
      startLoading(async () => {
        if (!target.files || target.files.length === 0) {
          showAlertInfo('Данные не выбраны');
          return;
        }

        const formData = new FormData();
        for (const file of target.files) {
          if (file.size > VIDEO_FILE_SIZE) {
            showAlertError('Размер файла превышает 200MB');
            return;
          }

          formData.append('key', file);
        }

        try {
          const video = await PostAdminService.upsertVideoFile(id, formData);

          setState((prevState) =>
            prevState.map((item) =>
              item.id === id
                ? { ...item, videoSet: [...item.videoSet, video] }
                : item,
            ),
          );
          showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
        } catch {
          showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
        }
      });
    },
    [showAlertSuccess, showAlertError, showAlertInfo, ALERT_MESSAGES],
  );

  const upsertVideoLink = useCallback(
    async (e: FormEvent<HTMLFormElement>, id: string | number) => {
      try {
        e.preventDefault();
        const { value } = e.currentTarget.elements['video'];
        const video = await PostAdminService.upsertVideoLink(id, value);

        setState((prevState) =>
          prevState.map((item) =>
            item.id === id
              ? { ...item, videoSet: [...item.videoSet, video] }
              : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertSuccess, showAlertError, showAlertInfo, ALERT_MESSAGES],
  );

  const deleteVideo = useCallback(
    async (videoId: string | number, postId: string | number) => {
      try {
        await PostAdminService.deleteVideo(videoId);
        setState((prevState) =>
          prevState.map((item) =>
            item.id === postId
              ? {
                  ...item,
                  videoSet: item.videoSet.filter(
                    (video) => video.id !== videoId,
                  ),
                }
              : item,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.DELETE_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.DELETE_ERROR);
      }
    },
    [showAlertError, showAlertError, ALERT_MESSAGES],
  );

  const upsertExtra = useCallback(
    async (e: FormEvent<HTMLFormElement>, postId: string | number) => {
      try {
        e.preventDefault();
        const body = Object.fromEntries(
          new FormData(e.currentTarget),
        ) as Partial<PostType.Extra>;

        const newExtra = await PostAdminService.upsertExtra(postId, body);

        setState((prevState) =>
          prevState.map((post) =>
            post.id === postId
              ? {
                  ...post,
                  extra: post.extra.map((item) =>
                    item.id === newExtra.id ? { ...item, ...newExtra } : item,
                  ),
                }
              : post,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertError, showAlertError, ALERT_MESSAGES],
  );

  const upsertRate = useCallback(
    async (e: FormEvent<HTMLFormElement>, postId: string | number) => {
      try {
        e.preventDefault();
        const body = Object.fromEntries(
          new FormData(e.currentTarget),
        ) as Partial<PostType.Rate>;

        const newExtra = await PostAdminService.upsertRate(postId, [body]);

        setState((prevState) =>
          prevState.map((post) =>
            post.id === postId
              ? {
                  ...post,
                  extra: post.extra.map((item) =>
                    item.id === newExtra.id ? { ...item, ...newExtra } : item,
                  ),
                }
              : post,
          ),
        );
        showAlertSuccess(ALERT_MESSAGES.UPSERT_SUCCESS);
      } catch {
        showAlertError(ALERT_MESSAGES.UPSERT_ERROR);
      }
    },
    [showAlertError, showAlertError, ALERT_MESSAGES],
  );

  return {
    state,
    upsertPartProps,
    upsertBlock,
    upsertLike,
    upsertBudget,
    upsertStar,
    upsertStatus,
    upsertOwner,
    upsertMainImage,
    deleteMainImage,
    upsertImages,
    deleteImage,
    upsertDocs,
    deleteDoc,
    upsertVideoLink,
    upsertVideoFile,
    deleteVideo,
    upsertExtra,
    upsertRate,
    submitFilter,
    resetFilter,
    pagination: {
      count: total,
      page: Number(params.page) || DEFAULT_PAGE,
      onPageChange,
      rowsPerPage: Number(params.size) || DEFAULT_QUANTITY,
    },
  };
};
