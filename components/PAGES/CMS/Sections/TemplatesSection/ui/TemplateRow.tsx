import { FC } from 'react';
import TableCell from '@mui/material/TableCell';
import { Template } from '../model/types/templateTypes';

interface TemplateRowProps {
  template: Template;
}

const TemplateRow: FC<TemplateRowProps> = ({ template }) => {
  return (
    <>
      <TableCell>{template.id ?? ''}</TableCell>
      <TableCell>{template.name ?? ''}</TableCell>
    </>
  );
};

export default TemplateRow;
