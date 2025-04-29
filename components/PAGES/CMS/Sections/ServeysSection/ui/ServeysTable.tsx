import { MouseEvent, useState } from 'react';
import { ErorrComponent } from '../../../../../UI/ErrorComponent/ErorrComponent';
import { LoaderSmall } from '../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../Shared/Table/ui/UniversalTable';
import SurveyRow from './ServeyRow/ServeyRow';
import { headers } from '../model/headers';
import { Survey } from '../model/types';
import { useGetSurveysListQuery } from '../api/serveyApi';


const SurveysListTable = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const {
    data: surveys,
    error,
    isFetching,
  } = useGetSurveysListQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const handleChangePage = (
    event: MouseEvent<HTMLButtonElement> | null,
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

  if (error) {
    return <ErorrComponent>Не удалось загрузить опросы</ErorrComponent>;
  }

  return (
    <>
      {isFetching ? (
        <LoaderSmall />
      ) : (
        <UniversalTable
          headers={headers}
          titleTable="Опросы"
          ariaLable="surveys table"
          labelRowsPerPage="Опросов на странице"
          rows={surveys ?? []}
          renderRow={(survey) => <SurveyRow survey={survey as Survey} />}
          emptyRows={0}
          rowsPerPage={rowsPerPage}
          page={page}
          totalRows={surveys?.length || 0}
          count={headers.length}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </>
  );
};

export default SurveysListTable;
