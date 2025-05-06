import { FC } from 'react';
import TableCell from '@mui/material/TableCell';
import { Survey } from '../../model/types';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { Edit } from '@mui/icons-material';
import { useAppDispatch } from 'store/store';
import { addNotification } from 'store/Notifications/notificationsSlice';
import { useDeleteSurveyMutation } from '../../api/serveyApi';

interface SurveyRowProps {
  survey: Survey;
  onViewSurvey: (survey: Survey) => void;
  refetch?: () => void;
}

const SurveyRow: FC<SurveyRowProps> = ({ survey, onViewSurvey, refetch }) => {
  const dispatch = useAppDispatch();
  const [deleteSurvey] = useDeleteSurveyMutation();

  const handleDelete = async () => {
    try {
      const res = await deleteSurvey({ id: survey.id })
        .unwrap()
        .then(() => {
          refetch?.();
          dispatch(
            addNotification({
              message: 'Опрос успешно удален',
              styles: 'SUCCESS',
            }),
          );
        })
        .catch(() => {
          dispatch(
            addNotification({
              message: 'Ошибка удаления опроса',
              styles: 'ERROR',
            }),
          );
        });
      return res;
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Ошибка удаления опроса',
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
          <IconButton onClick={handleDelete} aria-label="delete">
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      </TableCell>
    </>
  );
};

export default SurveyRow;
