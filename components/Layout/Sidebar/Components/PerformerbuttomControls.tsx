export {};
// import { useTranslation } from "next-i18next";
// import { useRouter } from "next/router";
// import React from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { headerSlice } from "../../../../store/HeaderData/headerSlice";
// import { toggleModalOn } from "../../../../store/Modal/modalSlice";
// import { addNotification } from "../../../../store/Notifications/notificationsSlice";
// import { toggleSidebarOff } from "../../../../store/SidebarStore/sidebarSlice";
// import { AppState } from "../../../../store/store";
// import CustomButton from "../../Buttons/CustomButton";
// import PerformerRegistrationForm from "../../../Modal/Auth/RegistrationForm/PerformerRegistrationForm";
// import PerformerRegistrationModalFooter from "../../../Modal/Auth/RegistrationForm/PerformerRegistrationModalFooter";

// const PerformerBottomControls = () => {
//     const dispatch = useDispatch();
//     const headerData = useSelector((state: AppState) => state.header);
//     const router = useRouter();
//     const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
//     const { t } = useTranslation("common");
//     const handleLogoutPerformer = async () => {
//       try {
//         const res = await fetch(
//           `${process.env.NEXT_PUBLIC_CLIENT_PERFORMER_BASE}/api/logout`,
//           {
//             credentials: "include",
//           }
//         );
//         if (res.ok) {
//           dispatch(headerSlice.actions.clearHeader());
//         }
//       } catch (error) {
//         dispatch(addNotification({ message: t("error"), styles: "ERROR" }));
//       }
//     };
// }

// export default PerformerBottomControls;
