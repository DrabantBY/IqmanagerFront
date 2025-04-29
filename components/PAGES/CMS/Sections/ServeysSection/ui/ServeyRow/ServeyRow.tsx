import { FC } from 'react';
import TableCell from '@mui/material/TableCell';
import { Survey } from '../../model/types';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';

interface SurveyRowProps {
  survey: Survey;
  onViewSurvey: (survey: Survey) => void;
}

const SurveyRow: FC<SurveyRowProps> = ({ survey, onViewSurvey }) => {
  return (
    <>
      <TableCell>{survey.id}</TableCell>
      <TableCell>{survey.eventType}</TableCell>
      <TableCell>
        <Tooltip title="Просмотреть опрос">
          <IconButton
            aria-label="view"
            onClick={() => onViewSurvey(survey)}
            size="small"
          >
            <Visibility />
          </IconButton>
        </Tooltip>
      </TableCell>
    </>
  );
};

export default SurveyRow;
