import { InputField } from '@common/components';

import { useMainSearch } from '@search/hooks';

export const MainSearch = () => {
  const searchProps = useMainSearch();

  return (
    <div>
      <InputField
        type="search"
        name="search"
        placeholder="Искать..."
        {...searchProps}
      />
    </div>
  );
};
