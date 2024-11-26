import { useTranslation } from "next-i18next";
import React, { Dispatch, SetStateAction } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  incrementBasketToggle,
  setBasketIds,
} from "../../../../../store/HeaderData/headerSlice";
import { addNotification } from "../../../../../store/Notifications/notificationsSlice";
import { AppState } from "../../../../../store/store";
import { IBasketItem } from "../../BasketPageContainer";

const DeleteConfirmation = ({
  basketItem,
  setShowDeleteConfirmation,
}: {
  basketItem: IBasketItem;
  setShowDeleteConfirmation: Dispatch<SetStateAction<boolean>>;
}) => {
  const header = useSelector((state: AppState) => state.header);
  const isLoggedIn = header.isLoggedIn;
  const { t } = useTranslation("basket");
  const dispatch = useDispatch();
  const handleDeleteOrder = async () => {
    const deleteLoggedInOrderElement = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/delElOr`,
          {
            method: "DELETE",
            credentials: "include",
            body: JSON.stringify([basketItem.id]),
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (res.ok) {
          // in order to refetch header data
          dispatch(incrementBasketToggle());
        } else {
          dispatch(
            addNotification({
              styles: "ERROR",
              message: t("delete-order-fail"),
            })
          );
        }
      } catch (error) {
        dispatch(
          addNotification({
            styles: "ERROR",
            message: t("delete-order-fail"),
          })
        );
      }
    };
    const deleteOfflineOrderElement = async () => {
      dispatch(
        setBasketIds(header.data.basketIds.filter((id) => id !== basketItem.id))
      );
    };

    if (isLoggedIn) {
      deleteLoggedInOrderElement();
    } else {
      deleteOfflineOrderElement();
    }
    setShowDeleteConfirmation(false);
  };
  return (
    <div className="absolute animate-fadein top-0 left-0 bottom-0 z-20 w-full h-full bg-white flex flex-col items-center justify-center">
      <div className="mb-4 text-sm">{t("are-you-sure-delete")}</div>
      <div className="flex">
        <button className="btn-primary w-20" onClick={handleDeleteOrder}>
          {t("yes")}
        </button>
        <button
          className="btn-secondary ml-4 w-20"
          onClick={() => setShowDeleteConfirmation(false)}
        >
          {t("no")}
        </button>
      </div>
    </div>
  );
};

export default DeleteConfirmation;
