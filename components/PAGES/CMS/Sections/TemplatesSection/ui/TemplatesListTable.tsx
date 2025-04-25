import { MouseEvent, useState } from 'react';

import { useGetTemplatesListQuery } from '../api/cmsTemplatesApi';
import { ErorrComponent } from '../../../../../UI/ErrorComponent/ErorrComponent';
import { LoaderSmall } from '../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../Shared/Table/ui/UniversalTable';
import { headers } from '../model/types/const/headers';
import TemplateRow from './TemplateRow';

const TemplatesListTable = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const {
    data: templates,
    error,
    isFetching,
  } = useGetTemplatesListQuery(
    {
      page,
      size: rowsPerPage,
    },
    {
      refetchOnMountOrArgChange: true,
    },
  );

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
    return <ErorrComponent>Не удалось загрузить шаблоны</ErorrComponent>;
  }

  return (
    <>
      {isFetching ? (
        <LoaderSmall />
      ) : (
        <UniversalTable
          headers={headers}
          titleTable="Шаблоны"
          ariaLable="templates table"
          labelRowsPerPage="Шаблонов на странице"
          rows={templates ?? []}
          renderRow={(template) => <TemplateRow template={template} />}
          emptyRows={0}
          rowsPerPage={rowsPerPage}
          page={page}
          totalRows={templates?.length || 0}
          count={headers.length}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </>
  );
};

export default TemplatesListTable;
