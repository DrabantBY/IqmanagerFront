import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setPostOnModerationStatus,
  setSelectedPostOnModeration,
} from '../../../../../../../../store/CMS/cmsSlice';
import { AppState } from '../../../../../../../../store/store';
import { LoaderSmall } from '../../../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../../../Shared/Table/ui/UniversalTable';
import ModerationPostsFilters from '../../ModerationPostsFilters/ui/ModerationPostsFilters';
import { useGetAllModerationPostsQuery } from '../api/ModerationPostsTableApi';
import { headers } from '../model/headers';
import { PostI } from '../model/types';
import PostRow from './PostRow/PostRow';
import UpdatePostStatusForm from './UpdatePostStatusForm';
import UpdatePerformerForm from './UpdatePerformerFrom';

const ModerationPostsTable: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const dispatch = useDispatch();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const filteredPostsOnModeration = cmsState.filteredPostsOnModeration;
  const isPostsOnModerationFiltersApplied =
    cmsState.isPostsOnModerationFiltersApplied;
  const postOnModerationStatus = cmsState.postOnModerationStatus;

  const {
    data: serverModerationPostsResponse,
    isLoading,
    refetch,
  } = useGetAllModerationPostsQuery(
    {
      page,
      size: rowsPerPage,
    },
    {
      skip: isPostsOnModerationFiltersApplied,
    },
  );

  const allPosts = serverModerationPostsResponse?.post || [];
  const allPostsSize = serverModerationPostsResponse?.size || 0;

  const posts =
    isPostsOnModerationFiltersApplied && filteredPostsOnModeration
      ? filteredPostsOnModeration.post || []
      : allPosts;

  const totalPostsSize =
    isPostsOnModerationFiltersApplied && filteredPostsOnModeration
      ? filteredPostsOnModeration.size || 0
      : allPostsSize;

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handlePostRowEditClick = (post: PostI) => {
    if (postOnModerationStatus !== 'update') {
      dispatch(setPostOnModerationStatus('update'));
      dispatch(setSelectedPostOnModeration(post));
    } else {
      dispatch(setSelectedPostOnModeration(post));
    }
  };

  const handlePerformerRowEditClick = (post: PostI) => {
    dispatch(setPostOnModerationStatus('change-performer'));
    dispatch(setSelectedPostOnModeration(post));
  };
  

  return (
    <>
      <ModerationPostsFilters rowsPerPage={rowsPerPage} page={page} />
      {isLoading ? (
        <LoaderSmall />
      ) : (
        <>
          <UniversalTable
            headers={headers}
            titleTable="Модерация объявлений"
            ariaLable="Moderation posts table"
            labelRowsPerPage="Постов на странице"
            rows={posts}
            renderRow={(post) => (
              <PostRow
                post={post as PostI}
                refetch={refetch}
                onClick={handlePostRowEditClick}
                onPerformerChange={handlePerformerRowEditClick}
              />
            )}
            emptyRows={0}
            rowsPerPage={rowsPerPage}
            page={page}
            totalRows={totalPostsSize}
            count={headers.length}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
          <UpdatePerformerForm  size={rowsPerPage} page={page} />
          <UpdatePostStatusForm size={rowsPerPage} page={page} />
        </>
      )}
    </>
  );
};

export default ModerationPostsTable;
