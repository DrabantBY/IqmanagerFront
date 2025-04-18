export interface TableFooterPropsI {
  labelRowsPerPage: string;
  rowsPerPage: number;
  page: number;
  totalRows: number;
  count: number;
  onPageChange: (event: unknown, newPage: number) => void;
  onRowsPerPageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}
