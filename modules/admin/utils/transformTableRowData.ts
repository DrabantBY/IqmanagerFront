interface TableRow {
  id:  number;
  [key: string]: string | number | boolean;
}

interface TransformedRow {
  id:  number;
  values: (string | number)[];
}

export const transformTableRowData = (data: TableRow[]): TransformedRow[] => {
  return data.reduce<TransformedRow[]>(
    (acc, item) => {
      acc.push({
        id: item.id,
        values: Object.values(item).map(val => typeof val === 'boolean' ? (val ? 'yes' : 'no') : val)
      });
      return acc;
    },
    [],
  );
};