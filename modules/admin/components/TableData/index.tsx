import type { FormEvent } from 'react';

import { TableActionDialog } from '@admin/components';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

type TableDataPropsType = {
  headers: string[];
  rows: { id: number; values: Array<string | number> }[];
  deleteAction: (id: number | string) => void;
  upsertAction: (e: FormEvent<HTMLFormElement>) => void;
};

export const TableData = ({
  headers,
  rows,
  deleteAction,
  upsertAction,
}: TableDataPropsType) => {
  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            {headers.map((header) => (
              <TableCell key={header}>{header}</TableCell>
            ))}
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map(({ id, values }) => (
            <TableRow key={id}>
              {values.map((value) => (
                <TableCell key={value}>{value}</TableCell>
              ))}
              <TableCell sx={{ display: 'flex' }}>
                <TableActionDialog
                  openBtn={(openDialog) => (
                    <IconButton
                      aria-label="edit"
                      color="secondary"
                      onClick={openDialog}
                    >
                      <EditIcon />
                    </IconButton>
                  )}
                  btnTitle="Редактировать"
                  callback={upsertAction}
                  postId={id}
                />

                <IconButton
                  aria-label="delete"
                  color="error"
                  onClick={() => {
                    deleteAction(id);
                  }}
                >
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
