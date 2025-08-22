type RawRow = {
  id: number;
  [key: string]: string | number | boolean;
};

type NormalRow = {
  id: number;
  values: (string | number)[];
};

export const transformTableRowData = (data: RawRow[]) => {
  return data.reduce<NormalRow[]>((acc, item) => {
    acc.push({
      id: item.id,
      values: Object.values(item).map((val) =>
        typeof val === 'boolean' ? (val ? 'yes' : 'no') : val,
      ),
    });
    return acc;
  }, []);
};
