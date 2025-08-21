import type { ReactNode } from 'react';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Toolbar from '@mui/material/Toolbar';
import Divider from '@mui/material/Divider';

type TableDataPropsType = {
  children?: (id: string | number) => ReactNode;
  tableTitle: string;
  headers: string[];
  rows: { id: number; values: Array<string | number> }[];
  hasActions?: boolean;
};

export const TableData = ({
  children,
  tableTitle,
  headers,
  rows,
  hasActions = false,
}: TableDataPropsType) => {
  return (
    <Paper>
      <Toolbar variant="regular">
        <Typography variant="h6">{tableTitle}</Typography>
      </Toolbar>
      <Divider />
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              {headers.map((header) => (
                <TableCell key={header}>{header}</TableCell>
              ))}

              {hasActions ? <TableCell>Actions</TableCell> : null}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map(({ id, values }) => (
              <TableRow key={id}>
                {values.map((value) => (
                  <TableCell key={value}>{value}</TableCell>
                ))}

                {hasActions && children ? (
                  <TableCell sx={{ display: 'flex' }}>{children(id)}</TableCell>
                ) : null}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};
