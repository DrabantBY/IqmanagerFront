import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { headerSlice } from "../../../../store/HeaderData/headerSlice";
import { toggleModalOn } from "../../../../store/Modal/modalSlice";
import { addNotification } from "../../../../store/Notifications/notificationsSlice";
import { toggleSidebarOff } from "../../../../store/SidebarStore/sidebarSlice";
import { AppState } from "../../../../store/store";
import PrimaryBtn from "../../Buttons/PrimaryBtn";

const BottomControls = () => {
  const dispatch = useDispatch();
  const headerData = useSelector((state: AppState) => state.header);
  const router = useRouter();
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const { t } = useTranslation("common");
  const handleLogout = async () => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/logout`,
        {
          credentials: "include",
        }
      );
      if (res.ok) {
        dispatch(headerSlice.actions.clearHeader());
      }
    } catch (error) {
      dispatch(addNotification({ message: t("error"), styles: "ERROR" }));
    }
  };

  const handleLoginBtn = () => {
    dispatch(toggleSidebarOff());
    dispatch(toggleModalOn("LOGIN"));
  };
  const handleSignInBtn = () => {
    dispatch(toggleSidebarOff());
    dispatch(toggleModalOn("REGISTER"));
  };
  const handleClientOffice = () => {
    dispatch(toggleSidebarOff());
    router.push("/clientoffice");
  };
  const handleBackoffice = () => {
    dispatch(toggleSidebarOff());
    router.push("/backoffice");
  };

  const handleCMS = () => {
    dispatch(toggleSidebarOff());
    router.push("/cmspage");
  };
  return (
    <div>
      <div className={`flex space-y-2 flex-col py-3 border-t`}>
        {!isLoggedIn && (
          <>
            <PrimaryBtn title={t("sign-in")} handleClick={handleLoginBtn} />
            <button onClick={handleSignInBtn} className="btn-transparent">
              {t("sign-up")}
            </button>
          </>
        )}
        {isLoggedIn && headerData.data && headerData.data.name && (
          <button onClick={handleClientOffice} className="btn-primary">
            {t("client-office")}
          </button>
        )}
        {isLoggedIn && (
          <button onClick={handleLogout} className="btn-transparent">
            {t("sign-out")}
          </button>
        )}
      </div>
      {router.asPath !== "/backoffice" && (
        <div className="pt-3 border-t">
          <button
            onClick={handleBackoffice}
            className="w-full px-5 py-[10px] flex justify-center bg-black text-white mb-3 rounded text-sm"
          >
            {t("performer-signin")}
          </button>
        </div>
      )}
      {/* {router.asPath !== "/backoffice" && ( */}
      <div className="pt-3 border-t">
        <button
          onClick={handleCMS}
          className="w-full px-5 py-[10px] flex justify-center bg-black text-white mb-3 rounded text-sm"
        >
          admin page
        </button>
      </div>
      {/* )} */}
    </div>
  );
};

export default BottomControls;
