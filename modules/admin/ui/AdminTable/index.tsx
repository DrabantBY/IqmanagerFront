import type { ReactNode, MouseEvent } from 'react';

import { ImageCell } from '@admin/ui';
import { checkImageExt } from '@admin/utils';

import Table from '@mui/material/Table';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableBody from '@mui/material/TableBody';
import TableFooter from '@mui/material/TableFooter';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TablePagination from '@mui/material/TablePagination';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';

type TableDataPropsType = {
  children?: (id: string | number) => ReactNode;
  headers: string[];
  rows: { id: number; values: Array<string | number> }[];
  deleteImage?: (id: string | number) => void;
  pagination?: {
    page: number;
    rowsPerPage: number;
    count: number;
    onPageChange: (e: MouseEvent | null, value: number) => void;
  };
};

export const AdminTable = ({
  children,
  headers,
  rows,
  deleteImage,
  pagination,
}: TableDataPropsType) => {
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
                <TableCell key={index}>
                  {checkImageExt(value) && deleteImage ? (
                    <ImageCell
                      imageId={id}
                      deleteImage={deleteImage}
                      imageName={value as string}
                    />
                  ) : (
                    value
                  )}
                </TableCell>
              ))}

              {children ? (
                <TableCell>
                  <Stack direction="row" spacing={0.5}>
                    {children(id)}
                  </Stack>
                </TableCell>
              ) : null}
            </TableRow>
          ))}
        </TableBody>
        {pagination ? (
          <TableFooter>
            <TableRow>
              <TablePagination
                {...pagination}
                labelDisplayedRows={({ count, page }) =>
                  `страница: ${page + 1} из ${Math.ceil(count / pagination?.rowsPerPage)}`
                }
                rowsPerPageOptions={[]}
                showFirstButton
                showLastButton
              />
            </TableRow>
          </TableFooter>
        ) : null}
      </Table>
    </TableContainer>
  );
};
