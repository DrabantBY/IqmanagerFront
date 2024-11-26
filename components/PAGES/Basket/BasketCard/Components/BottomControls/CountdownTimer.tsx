import { useTranslation } from "next-i18next";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleModalOff } from "../../../../../../store/Modal/modalSlice";
import { AppState } from "../../../../../../store/store";
import { IBasketItem } from "../../../BasketPageContainer";

const CountdownTimer = ({ basketItem }: { basketItem: IBasketItem }) => {
  const { t } = useTranslation("basket");
  const [currentTime, setCurrenttime] = useState(() => {
    return Number(new Date());
  });
  const modal = useSelector((state: AppState) => state.modal);
  useEffect(() => {
    const interval = setInterval(
      () => setCurrenttime((val) => val + 1000),
      1000
    );
    return () => {
      clearInterval(interval);
    };
  }, []);

  const getTimeRemaining = () => {
    const offset = new Date().getTimezoneOffset() * 60 * 1000;
    const total = basketItem.dateEvent * 1000 - currentTime - offset;
    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    const days = Math.floor(total / (1000 * 60 * 60 * 24));

    return {
      total,
      days,
      hours,
      minutes,
      seconds,
    };
  };
  const { total, days, hours, minutes, seconds } = getTimeRemaining();

  return (
    <>
      {total > 0 ? (
        <div className="w-full items-baseline flex justify-start space-x-4">
          {days > 0 && (
            <div className="w-fit text-sm flex justify-center items-baseline">
              {t("num-days")}: {days}
            </div>
          )}
          <div className="flex text-sm w-fit justify-center">
            {t("num-hours")}: {hours > 9 ? hours : `0${hours}`}:
            {minutes > 9 ? minutes : `0${minutes}`}:
            {seconds > 9 ? seconds : `0${seconds}`}
          </div>
        </div>
      ) : (
        <></>
      )}
    </>
  );
};

export default CountdownTimer;
