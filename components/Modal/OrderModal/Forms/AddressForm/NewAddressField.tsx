import { TrashIcon } from '@heroicons/react/outline';
import clsx from 'clsx';
import { useTranslation } from 'next-i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedEventAddress } from '../../../../../store/SelectedEvent/selectedEventSlice';
import { AppState, useAppDispatch } from '../../../../../store/store';
import Button from '../../../../UI/Buttons/Button';

interface Props {
  added: boolean;
  index: number;
}
const NewAddressField = ({ added, index }: Props) => {
  const { t } = useTranslation('modals');
  const [userInput, setUserInput] = useState('');
  const dispatch = useAppDispatch();
  const selectedEventAddress = useSelector(
    (state: AppState) => state.selectedEvent.address ?? [],
  );
  
  const [inputError, setInputError] = useState(false);

  const handleSubmit = () => {
    if (userInput.length < 1) {
      setInputError(true);
      return;
    }
    dispatch(setSelectedEventAddress([...selectedEventAddress, userInput]));
  };
  const handleDelete = () => {
    dispatch(
      setSelectedEventAddress(
        selectedEventAddress.filter((item, idx) => index !== idx),
      ),
    );
    setUserInput('');
    if (index >= 1) {
      // setNumFields((prevValue) => prevValue - 1);
    }
  };

  // Set input value to "" on reset
  useEffect(() => {
    if (selectedEventAddress[index]) {
      setUserInput(selectedEventAddress[index]);
    }
    if (selectedEventAddress.length === 0) {
      setUserInput('');
    }
  }, [index, selectedEventAddress]);

  return (
    <div className="w-full animate-fadein mt-3 flex flex-col sm:flex-row items-end sm:items-center sm:h-10 justify-between space-y-2 sm:space-y-0 sm:space-x-2">
      <>
        <input
          autoFocus={true}
          disabled={added}
          value={userInput}
          onChange={(e) => {
            setInputError(false);
            setUserInput(e.target.value);
          }}
          type="text"
          className={clsx(
            {
              'ring-red-400': inputError,
              'ring-transparent': !inputError,
              'bg-slate-100 select-none': added,
              'bg-white': !added,
            },
            'border w-full rounded px-3 h-10 sm:h-full outline-none ring-transparent ring-2 focus:ring-indigo-500',
          )}
        />

        {!added && (
          <>
            <Button
              title={t('confirm')}
              type="button"
              style="GHOST"
              onClick={handleSubmit}
              overwriteBtnStyle="w-auto h-full"
            />
            {index > 0 && (
              <Button
                type="button"
                title={''}
                style="GHOST"
                overwriteBtnStyle="w-auto h-full p-0 px-2 py-2"
              >
                <TrashIcon className="h-6 w-6" />
              </Button>
            )}
          </>
        )}
        {added && (
          <Button
            type="button"
            title={t('delete')}
            onClick={handleDelete}
            style="TRANSPARENT"
            overwriteBtnStyle=" w-auto h-full"
          />
        )}
      </>
    </div>
  );
};

export default NewAddressField;
