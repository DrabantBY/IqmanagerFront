import { FC, useEffect, useMemo, useState } from 'react';
import { useFormikContext } from 'formik';
import * as Yup from 'yup';
import { useSearchUsersQuery } from 'store/api/adminBasketApi';
import { Input } from 'components/UI/Input/Input';
import { OrderFormValuesType } from '../ConfirmationForm/ConfirmationForm';
import useDebounce from 'hooks/useDebounce';

export const clientSearchStepValidation = Yup.object().shape({
  userId: Yup.number()
    .required('Выберите клиента')
    .typeError('Неверный клиент'),
})

interface User { 
  id: number; 
  name: string; 
  lastName: string 
}

const formatUser = (u: User | undefined) =>
  u ? `${u.name} ${u.lastName}` : '';

export const ClientSearchStep: FC = () => {
  const { setFieldValue, values } = useFormikContext<OrderFormValuesType>();

  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 300);
  const cleaned = debounced.trim();

  const skipSearch = cleaned.length < 2 || !!values.userId;

  const {
    data: searchData = [],
    isFetching: searchFetching,
   } = useSearchUsersQuery(
      /^\d+$/.test(cleaned) ? { id: Number(cleaned) } : { fullName: cleaned },
      { skip: skipSearch }
    );
    

  const { data: selectedData = [] } = useSearchUsersQuery(
    { id: values.userId },
    { skip: !values.userId }
  );

  const list: User[] = useMemo(
    () => (values.userId ? selectedData : searchData),
    [values.userId, selectedData, searchData]
  );

  useEffect(() => {
    if (!values.userId) return;

    const u = selectedData[0];
    const formatted = formatUser(u);

    if (formatted && query !== formatted) setQuery(formatted);
  }, [values.userId, selectedData, query]);

  const handleSelect = (u: User) => {
    setFieldValue('userId', u.id);
    setQuery(formatUser(u));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const text = e.target.value;
    setQuery(text);

    if (values.userId) setFieldValue('userId', undefined);
  };

  const showDropdown = !values.userId && cleaned.length >= 2;

  return (
    <div className="flex flex-col gap-2">
      <Input
        label="Введите имя или id заказчика"
        value={query}
        onChange={handleChange}
        className="w-full"
        inputClassname="border-iqBlueColor"
      />

      {showDropdown && (
        <ul className="max-h-40 overflow-auto mb-3 border border-gray-200 rounded">
          {searchFetching && <li className="p-2 text-sm text-gray-500">Поиск…</li>}

          {list.map((u) => {
            const label = formatUser(u);
            return (
              <li
                key={u.id}
                className="cursor-pointer p-2 rounded hover:bg-gray-100"
                onClick={() => handleSelect(u)}
              >
                {label}
              </li>
            );
          })}

          {!searchFetching && list.length === 0 && (
            <li className="p-2 text-sm text-gray-500">Ничего не найдено</li>
          )}
        </ul>
      )}
    </div>
  );
}
