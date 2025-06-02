import { FC, useState } from 'react';
import TableCell from '@mui/material/TableCell';
import { Survey } from '../../model/types';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Edit } from '@mui/icons-material';
import { useAppDispatch } from 'store/store';
import { addNotification } from 'store/Notifications/notificationsSlice';
import { useDeleteSurveyMutation } from '../../api/serveyApi';
import ConfirmDialog from 'components/PAGES/CMS/Shared/ConfirmDialog/ConfirmDialog';

interface SurveyRowProps {
  survey: Survey;
  onViewSurvey: (survey: Survey) => void;
  refetch?: () => void;
}

const SurveyRow: FC<SurveyRowProps> = ({ survey, onViewSurvey, refetch }) => {
  const dispatch = useAppDispatch();
  const [deleteSurvey] = useDeleteSurveyMutation();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleDeleteConfirmed = async () => {
    try {
      await deleteSurvey({ id: survey.id }).unwrap();
      refetch?.();
      dispatch(addNotification({ message: 'Опрос успешно удален', styles: 'SUCCESS' }));
    } catch {
      dispatch(addNotification({ message: 'Ошибка удаления опроса', styles: 'ERROR' }));
    } finally {
      setConfirmOpen(false);
    }
  };

  const handleCopyLink = async () => {
    const link = `${window.location.origin}/survey/${survey.id}`;
    try {
      await navigator.clipboard.writeText(link);
      dispatch(
        addNotification({
          message: 'Ссылка скопирована в буфер обмена',
          styles: 'SUCCESS',
        }),
      );
    } catch {
      dispatch(
        addNotification({
          message: 'Не удалось скопировать ссылку',
          styles: 'ERROR',
        }),
      );
    }
  };

  return (
    <>
      <TableCell>{survey.id}</TableCell>
      <TableCell>{survey.eventType}</TableCell>
      <TableCell>
        <Tooltip title="Копировать ссылку">
          <IconButton onClick={handleCopyLink} size="small" aria-label="copy-link">
            <ContentCopyIcon fontSize="inherit" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Редактировать опрос">
          <IconButton
            aria-label="view"
            onClick={() => onViewSurvey(survey)}
            size="small"
          >
            <Edit />
          </IconButton>
        </Tooltip>
        <Tooltip title="Удалить опрос">
          <IconButton onClick={() => setConfirmOpen(true)} aria-label="delete">
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </TableCell>

      <ConfirmDialog
        open={confirmOpen}
        title="Удаление опроса"
        message="Вы уверены, что хотите удалить опрос?"
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
};

export default SurveyRow;