import FancyTable, { ITableEntry } from '../../../../UI/FancyTable/FancyTable';

interface Props {
  country: string | null;
  region: string | null;
  city: string | null;
  address: string | null;
}
const PostAddressContainer = ({ country, region, city, address }: Props) => {
  const formatWhereabouts = () => {
    const c = country ? country : '';
    const r = region ? region : '';
    const ct = city ? city : '';
    return [ct, r, c].filter((item) => item.length > 0).join(', ');
  };
  const formatData = () => {
    const data: ITableEntry[] = [];
    if (address) {
      data.push({
        title: 'Адрес',
        values: [address],
      });
    }
    data.push({
      title: 'Регион',
      values: [formatWhereabouts()],
    });
    return data;
  };

  return (
    <FancyTable
      compact={true}
      disablePaddingX={true}
      noBold={true}
      data={formatData()}
      tableHeader="Расположение"
      rowTitleStyle="DIM"
      tableStyle="mb-3"
    />
  );
};

export default PostAddressContainer;
