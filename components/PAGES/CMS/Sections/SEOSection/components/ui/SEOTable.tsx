import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSEOFormStatus } from '../../../../../../../store/CMS/cmsSlice';
import { AppState } from '../../../../../../../store/store';
import { LoaderSmall } from '../../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../../Shared/Table/ui/UniversalTable';
import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useGetAllSEOPostsQuery } from '../api/SEOTableApi';
import { headers } from '../model/headers';
import { SEOPost } from '../model/types';
import PostRow from './PostRow/PostRow';
import SEOFilter from './SEOFilter';
import PostWrapper from './PostWrapper/PostWrapper';

const SEOTable: React.FC = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const cmsState = useSelector((state: AppState) => state.CMS);
  const filteredSEOPosts = cmsState.filteredSEOPosts;
  const isSEOFiltersApplied = cmsState.isSEOFiltersApplied;
  const dispatch = useDispatch();

  const {
    data: serverSEOResponse,
    isLoading,
    refetch,
  } = useGetAllSEOPostsQuery(
    {
      page,
      size: rowsPerPage,
    },
    {
      skip: isSEOFiltersApplied,
      refetchOnMountOrArgChange: true,
    },
  );

  const allSEOPosts = serverSEOResponse?.seoPosts || [];
  const allSEOPostsSize = serverSEOResponse?.size || 0;

  const posts =
    isSEOFiltersApplied && filteredSEOPosts
      ? filteredSEOPosts.requests
      : allSEOPosts;
  const totalPostsSize =
    isSEOFiltersApplied && filteredSEOPosts
      ? filteredSEOPosts.size
      : allSEOPostsSize;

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

  const handleCreateClick = () => {
    dispatch(setSEOFormStatus('create'));
  };

  return (
    <>
      <SEOFilter rowsPerPage={rowsPerPage} page={page} />
      {isLoading ? (
        <LoaderSmall />
      ) : (
        <>
          <div>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              className="bg-slate-600"
              onClick={handleCreateClick}
            >
              Создать
            </Button>
          </div>
          <UniversalTable
            headers={headers}
            titleTable="СЕО Объявления"
            ariaLable="SEO Posts table"
            labelRowsPerPage="Постов на странице"
            rows={posts}
            renderRow={(post) => (
              <PostRow post={post as SEOPost} refetch={refetch} />
            )}
            emptyRows={0}
            rowsPerPage={rowsPerPage}
            page={page}
            totalRows={totalPostsSize}
            count={headers.length}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
          <PostWrapper refetch={refetch} />
        </>
      )}
    </>
  );
};

export default SEOTable;
