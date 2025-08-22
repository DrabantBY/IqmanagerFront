import type { ReactNode } from 'react';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';

type TableDataPropsType = {
  children?: (id: string | number) => ReactNode;
  headers: string[];
  rows: { id: number; values: Array<string | number> }[];
};

export const AdminTable = ({ children, headers, rows }: TableDataPropsType) => {
  return (
    <TableContainer component={Paper} sx={{ marginBlockStart: '12px' }}>
      <Table size="small">
        <TableHead>
          <TableRow selected>
            {headers.map((header) => (
              <TableCell align="center" key={header}>
                {header}
              </TableCell>
            ))}

            {children ? <TableCell>действия</TableCell> : null}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map(({ id, values }) => (
            <TableRow key={id}>
              {values.map((value, index) => (
                <TableCell key={index}>{value}</TableCell>
              ))}

              {children ? (
                <TableCell>
                  <Stack direction="row">{children(id)}</Stack>
                </TableCell>
              ) : null}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
