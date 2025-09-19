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
import Grid from '@mui/material/Grid';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';

type AdminTableProps<T> = {
  children?: (data: T) => ReactNode;
  rows: Record<string, string>;
  list: T[];
  deleteImage?: (id: string | number) => void;
  pagination?: {
    page: number;
    rowsPerPage: number;
    count: number;
    onPageChange: (e: MouseEvent | null, value: number) => void;
  };
};

export const AdminTable = <T extends { id: string | number }>({
  children,
  rows,
  list,
  deleteImage,
  pagination,
}: AdminTableProps<T>) => {
  const rowNames = Object.values(rows);
  const rowKeys = Object.keys(rows);

  return (
    <TableContainer component={Paper} sx={{ marginBlockStart: '12px' }}>
      <Table size="small">
        <TableHead>
          <TableRow selected>
            {rowNames.map((header) => (
              <TableCell align="center" key={header}>
                {header}
              </TableCell>
            ))}

            {children ? <TableCell>действия</TableCell> : null}
          </TableRow>
        </TableHead>
        <TableBody>
          {list.map((item) => (
            <TableRow key={item.id}>
              {rowKeys.map((key, index) => {
                if (checkImageExt(item[key])) {
                  return (
                    <TableCell key={index}>
                      <ImageCell
                        id={item.id}
                        deleteImage={deleteImage ?? (() => {})}
                        imageName={item[key]}
                      />
                    </TableCell>
                  );
                }

                if (typeof item[key] === 'boolean') {
                  return (
                    <TableCell key={index}>
                      {item[key] ? (
                        <TaskAltOutlinedIcon color="success" />
                      ) : (
                        <CancelOutlinedIcon color="error" />
                      )}
                    </TableCell>
                  );
                }

                return <TableCell key={index}>{item[key]}</TableCell>;
              })}

              {children ? (
                <TableCell>
                  <Grid
                    container
                    columns={3}
                    spacing={0.5}
                    sx={{ inlineSize: '128px' }}
                  >
                    {children(item)}
                  </Grid>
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
