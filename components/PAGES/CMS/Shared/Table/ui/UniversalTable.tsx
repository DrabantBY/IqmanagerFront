import React from 'react';
import Table from '@mui/material/Table';
import TableContainer from '@mui/material/TableContainer';
import Paper from '@mui/material/Paper';
import TableHeaderCustomComponent from './TableHeader/TableHeader';
import TableBodyCustomComponent from './TableBody/TableBody';
import TableFooterCustomComponent from './TableFooter/TableFooter';

interface UniversalTableProps<T> {
  headers: {
    id: number;
    name: string;
  }[];
  titleTable: string;
  ariaLable: string;
  labelRowsPerPage: string;
  rows: T[];
  renderRow: (row: T) => React.ReactNode;
  emptyRows: number;
  rowsPerPage: number;
  page: number;
  totalRows: number;
  count: number;
  onPageChange: (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => void;
  onRowsPerPageChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
}

const UniversalTable = <T,>({
  headers,
  titleTable,
  ariaLable,
  labelRowsPerPage,
  rows,
  renderRow,
  emptyRows,
  rowsPerPage,
  page,
  totalRows,
  count,
  onPageChange,
  onRowsPerPageChange,
}: UniversalTableProps<T>) => {
  return (
    <TableContainer component={Paper}>
      <h2 className="text-bold py-5 px-3">{titleTable}</h2>
      <Table
        aria-label={ariaLable}
        sx={{ minWidth: '600px', width: '100%', tableLayout: 'auto' }}
      >
        <TableHeaderCustomComponent headers={headers} />
        <TableBodyCustomComponent
          emptyRows={emptyRows}
          rows={rows}
          renderRow={renderRow}
          tableCellQuantaty={count}
        />
        <TableFooterCustomComponent
          labelRowsPerPage={labelRowsPerPage}
          rowsPerPage={rowsPerPage}
          page={page}
          totalRows={totalRows}
          count={count}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
        />
      </Table>
    </TableContainer>
  );
};

export default UniversalTable;
