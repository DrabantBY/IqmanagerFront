import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { useAvatarDrawerActions } from "../components/Layout/AvatarDropdown/model/slice/avatarDrawerSlice";
import { toggleModalOff } from "../store/Modal/modalSlice";
import { useDeviceDetect } from "./useDeviceDetect";

export const useCancelFormAction = () => {
    const dispatch = useDispatch();
    const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const handleCancel = () => {
    if (isMobile) {
      setDrawerChildren(null);
      setIsDrawerOpen(false);

    } else {
      dispatch(toggleModalOff());
    }
  };

  return { handleCancel };
}
