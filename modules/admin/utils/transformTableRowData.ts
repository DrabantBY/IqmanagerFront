type RawRow = {
  id: number;
  [key: string]: string | number | boolean | null | object;
};

type NormalRow = {
  id: number;
  values: (string | number)[];
};

type Dictionary = Readonly<object>;

const normalizeRow = (row: RawRow, dictionary: Dictionary) => {
  return Object.entries(row).reduce<(string | number)[]>((acc, [key, val]) => {
    if (dictionary[key] === undefined) {
      return acc;
    }

    if (val === null) {
      acc.push('null');
      return acc;
    }

    if (typeof val === 'boolean' && val) {
      acc.push('да');
      return acc;
    }

    if (typeof val === 'boolean' && !val) {
      acc.push('нет');
      return acc;
    }

    if (typeof val === 'string' || typeof val === 'number') {
      acc.push(val);
      return acc;
    }

    return acc;
  }, []);
};

export const transformTableRowData = (
  data: RawRow[],
  dictionary: Dictionary,
) => {
  return data.reduce<NormalRow[]>((acc, item) => {
    acc.push({
      id: item.id,
      values: normalizeRow(item, dictionary),
    });
    return acc;
  }, []);
};
