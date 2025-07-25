import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useDeviceDetect } from '../../../../hooks/useDeviceDetect';
import { useGetUserDataQuery } from '../../../../store/api/iqmApi';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { AppState } from '../../../../store/store';
import { useAvatarDrawerActions } from '../../../Layout/AvatarDropdown/model/slice/avatarDrawerSlice';
import Button from '../../../UI/Buttons/Button';
import FancyTable, { ITableEntry } from '../../../UI/FancyTable/FancyTable';
import LoaderAbsolute from '../../../UI/Loaders/LoaderAbsolute';

const UserDataPanel = () => {
  const [refetchToggle, setRefetchToggle] = useState(false);

  const { data, isLoading, error } = useGetUserDataQuery(refetchToggle, {
    refetchOnMountOrArgChange: true,
  });
  const modal = useSelector((state: AppState) => state.modal);
  const modalContent = modal.content;

  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const formattedData = (() => {
    let values: ITableEntry[] = [];
    if (!data) {
      return values;
    }

    values = [
      {
        values: [data.name],
        title: 'Имя',
      },
      {
        values: [data.lastName],
        title: 'Фамилия',
      },
      {
        values: [data.email],
        title: 'Адрес электронной почты',
      },
      {
        values: [data.web],
        title: 'Социальная сеть',
      },
      {
        values: [data.country],
        title: 'Страна',
      },
      {
        values: [data.region],
        title: 'Регион',
      },
      {
        values: [data.city],
        title: 'Город',
      },
    ];

    return values;
  })();

  const dispatch = useDispatch();

  const toggleChangeModal = () => {
    if (isMobile) {
      setIsDrawerOpen(true);
      setDrawerChildren('REGISTER_PERSONAL_DATA');
    } else {
      dispatch(toggleModalOn('REGISTER_PERSONAL_DATA'));
    }
  };

  useEffect(() => {
    if (modalContent === '') {
      setRefetchToggle((refetchToggle) => !refetchToggle);
    }
  }, [modalContent]);
  return (
    <>
      {data && (
        <div className="animate-fadein flex flex-col items-left">
          <h3 className="mb-12 boldText">Ваши данные"</h3>
          <FancyTable
            data={formattedData}
            tableStyle="md:w-1/2 sm:w-full rounded-iqXS bg-iqBg"
          />

          <Button
            type="button"
            title="Изменить"
            style="FANCY"
            onClick={toggleChangeModal}
            overwriteBtnStyle="my-3  w-fit"
          />
        </div>
      )}
      {isLoading && (
        <div className="mx-auto  relative animate-fadein flex flex-col min-w-[320px] min-h-[400px] items-center justify-start w-full max-w-lg py-6">
          <LoaderAbsolute size="md" borderColor="border-slate-200" />
        </div>
      )}
      {error && (
        <div className="mx-auto flex items-center justify-center relative animate-fadein min-w-[320px] min-h-[400px]  w-full max-w-lg py-6">
          Не удалось загрузить данные
        </div>
      )}
    </>
  );
};

export default UserDataPanel;
