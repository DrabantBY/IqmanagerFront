import { MouseEvent, useState } from 'react';
import { ErorrComponent } from '../../../../../UI/ErrorComponent/ErorrComponent';
import { LoaderSmall } from '../../../../../UI/Loaders/LoaderSmall';
import UniversalTable from '../../../Shared/Table/ui/UniversalTable';
import SurveyRow from './ServeyRow/ServeyRow';
import { headers } from '../model/headers';
import { Survey } from '../model/types';
import { useGetSurveysListQuery } from '../api/serveyApi';
import { Button, Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CreateSurvey from './CreateSurvey/CreateSurvey';
import ViewSurveyModal from './ViewSurveyModal/ViewSurveyModal';
import EditSurveyModal from './EditSurvey/EditSurvey';


const SurveysListTable = () => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedSurveyId, setSelectedSurveyId] = useState<number | null>(null);

  const {
    data: surveys,
    error,
    isFetching,
    refetch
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

  const handleOpenCreateDialog = () => {
    setIsCreateDialogOpen(true);
  };

  const handleCloseCreateDialog = () => {
    setIsCreateDialogOpen(false);
  };

  const handleOpenEditSurvey = (survey: Survey) => {
    setSelectedSurveyId(survey.id);
    setIsEditDialogOpen(true);
  };
  
  const handleCloseEditSurvey = () => {
    setSelectedSurveyId(null);
    setIsEditDialogOpen(false);
  };

  if (error) {
    return <ErorrComponent>Не удалось загрузить опросы</ErorrComponent>;
  }

  return (
    <>
      <Button
        variant="contained"
        color="primary"
        onClick={handleOpenCreateDialog}
        className="mb-4"
      >
        Создать новый опрос
      </Button>

      {isFetching ? (
        <LoaderSmall />
      ) : (
        <UniversalTable
          headers={headers}
          titleTable="Опросы"
          ariaLable="surveys table"
          labelRowsPerPage="Опросов на странице"
          rows={surveys ?? []}
          renderRow={(survey) => (
            <SurveyRow
              survey={survey as Survey}
              onViewSurvey={handleOpenEditSurvey}
              refetch={refetch}
            />
          )}
          emptyRows={0}
          rowsPerPage={rowsPerPage}
          page={page}
          totalRows={surveys?.length || 0}
          count={headers.length}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}

      <Dialog
        open={isCreateDialogOpen}
        onClose={handleCloseCreateDialog}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>
          Создать опрос
          <IconButton
            aria-label="close"
            onClick={handleCloseCreateDialog}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <CreateSurvey handleDialogClose={handleCloseCreateDialog} />
        </DialogContent>
      </Dialog>

      {selectedSurveyId !== null && (
          <EditSurveyModal
            open={isEditDialogOpen}
            onClose={handleCloseEditSurvey}
            surveyId={selectedSurveyId}
          />
      )}
    </>
  );
};

export default SurveysListTable;
