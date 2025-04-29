export interface TableBodyCustomComponentPropsI<T> {
  rows: T[];
  emptyRows: number;
  tableCellQuantaty: number;
  renderRow: (row: T) => React.ReactNode;
}
