import React from 'react';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { TableBodyCustomComponentPropsI } from '../../model/TableBody/types';

const TableBodyCustomComponent = <T,>({
  rows,
  renderRow,
  emptyRows,
  tableCellQuantaty,
}: TableBodyCustomComponentPropsI<T>) => {
  return (
    <TableBody>
      {rows.map((row, index) => (
        <TableRow
          key={index}
          sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
          className="w-full"
        >
          {renderRow(row)}
        </TableRow>
      ))}
      {emptyRows > 0 && (
        <TableRow style={{ height: 53 * emptyRows }}>
          <TableCell colSpan={tableCellQuantaty} />
        </TableRow>
      )}
    </TableBody>
  );
};

export default TableBodyCustomComponent;
