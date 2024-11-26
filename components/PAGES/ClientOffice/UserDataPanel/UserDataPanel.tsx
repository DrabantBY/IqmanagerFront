import { useTranslation } from "next-i18next";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useGetUserDataQuery } from "../../../../store/api/iqmApi";
import { toggleModalOn } from "../../../../store/Modal/modalSlice";
import { AppState } from "../../../../store/store";
import FancyTable, { ITableEntry } from "../../../UI/FancyTable/FancyTable";
import LoaderAbsolute from "../../../UI/Loaders/LoaderAbsolute";

const UserDataPanel = () => {
  const { t } = useTranslation("clientoffice");
  const [refetchToggle, setRefetchToggle] = useState(false);
  const { data, isLoading, error } = useGetUserDataQuery(refetchToggle, {
    refetchOnMountOrArgChange: true,
  });
  const modal = useSelector((state: AppState) => state.modal);
  const modalContent = modal.content;
  const formattedData = (() => {
    let values: ITableEntry[] = [];
    if (!data) {
      return values;
    }

    values = [
      {
        values: [data.name],
        title: t("name"),
      },
      {
        values: [data.lastName],
        title: t("surname"),
      },
      {
        values: [data.email],
        title: t("email"),
      },
      {
        values: [data.web],
        title: t("social-net"),
      },
      {
        values: [data.country],
        title: t("country"),
      },
      {
        values: [data.region],
        title: t("region"),
      },
      {
        values: [data.city],
        title: t("city"),
      },
    ];

    return values;
  })();
  const dispatch = useDispatch();
  const toggleChangeModal = () => {
    dispatch(toggleModalOn("REGISTER_PERSONAL_DATA"));
  };

  useEffect(() => {
    if (modalContent === "") {
      setRefetchToggle((refetchToggle) => !refetchToggle);
    }
  }, [modalContent]);
  return (
    <>
      {data && (
        <div className="mx-auto animate-fadein flex flex-col items-center justify-start w-full max-w-lg py-6">
          <h3 className="mb-12 text-xl font-medium w-fit mx-auto">
            {t("your-data")}
          </h3>
          <FancyTable data={formattedData} />

          <div className="flex mt-6 w-full justify-end">
            <button
              onClick={toggleChangeModal}
              className="btn-secondary my-3  w-fit"
            >
              {t("change")}
            </button>
          </div>
        </div>
      )}
      {isLoading && (
        <div className="mx-auto  relative animate-fadein flex flex-col min-w-[320px] min-h-[400px] items-center justify-start w-full max-w-lg py-6">
          <LoaderAbsolute size="md" borderColor="border-slate-200" />
        </div>
      )}
      {error && (
        <div className="mx-auto flex items-center justify-center relative animate-fadein min-w-[320px] min-h-[400px]  w-full max-w-lg py-6">
          {t("failed-to-load-data")}
        </div>
      )}
    </>
  );
};

export default UserDataPanel;
