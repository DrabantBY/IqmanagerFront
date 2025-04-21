import React from 'react';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { TableHeaderCustomComponentPropsI } from '../../model/TableHeader/types';

const TableHeaderCustomComponent: React.FC<
  TableHeaderCustomComponentPropsI
> = ({ headers }) => {
  return (
    <TableHead>
      <TableRow>
        {headers.map((header, index) => (
          <TableCell
            className="font-bold"
            key={header.id}
            align={index > 1 ? 'center' : 'left'}
          >
            {header.name}
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
};

export default TableHeaderCustomComponent;
