import { PlusIcon, TrashIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import React, { Dispatch, useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addNotification } from "../../../../../store/Notifications/notificationsSlice";
import { setSelectedEventAddress } from "../../../../../store/SelectedEvent/selectedEventSlice";
import { AppState } from "../../../../../store/store";

interface Props {
  added: boolean;
  index: number;
  // setNumFields: Dispatch<React.SetStateAction<number>>;
  // setInputFieldsNumber: Dispatch<React.SetStateAction<number>>;
}
const NewAddressField = ({ added, index }: Props) => {
  const { t } = useTranslation("modals");
  const [userInput, setUserInput] = useState("");
  const dispatch = useDispatch();
  const selectedEventAddress = useSelector(
    (state: AppState) => state.selectedEvent.address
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
        selectedEventAddress.filter((item, idx) => index !== idx)
      )
    );
    setUserInput("");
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
      setUserInput("");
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
          className={`${added ? "bg-slate-100 select-none" : "bg-white"} ${
            inputError ? "ring-red-400" : "ring-transparent"
          } border   w-full  rounded px-3 h-10 sm:h-full outline-none ring-transparent ring-2  focus:ring-indigo-500`}
        />

        {!added && (
          <>
            <button
              type="button"
              onClick={handleSubmit}
              className="btn-secondary w-auto h-full"
            >
              {t("confirm")}
            </button>
            {index > 0 && (
              <button
                type="button"
                // onClick={() => setNumFields((prevVal) => prevVal - 1)}
                className="btn-secondary w-auto h-full p-0 px-2 py-2"
              >
                <TrashIcon className="h-6 w-6" />
              </button>
            )}
          </>
        )}
        {added && (
          <button
            type="button"
            onClick={handleDelete}
            className="btn-tertiary w-auto h-full"
          >
            {t("delete")}
          </button>
        )}
      </>
    </div>
  );
};

export default NewAddressField;
