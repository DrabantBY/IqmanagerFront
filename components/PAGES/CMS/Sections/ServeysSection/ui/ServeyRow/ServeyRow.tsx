import { FC } from 'react';
import TableCell from '@mui/material/TableCell';
import { Survey } from '../../model/types';


interface SurveyRowProps {
  survey: Survey;
}

const SurveyRow: FC<SurveyRowProps> = ({ survey }) => {
  return (
    <>
      <TableCell>{survey.id}</TableCell>
      <TableCell>{survey.eventType}</TableCell>
    </>
  );
};

export default SurveyRow;
