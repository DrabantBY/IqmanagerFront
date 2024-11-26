import { useDispatch, useSelector } from "react-redux";
import { toggleSidebarOff } from "../../../store/SidebarStore/sidebarSlice";
import { AppState } from "../../../store/store";
import Navigation from "./Components/Navigation";
import BottomControls from "./Components/BottomControls";
import { Transition } from "@headlessui/react";

export const Sidebar = () => {
  const dispatch = useDispatch();
  const sidebar = useSelector((state: AppState) => state.sidebar.isOpen);

  function disableSidebar() {
    dispatch(toggleSidebarOff());
  }

  return (
    /* This `show` prop controls all nested `Transition.Child` components. */
    <Transition show={sidebar} className="fixed inset-0 z-30">
      {/* Background overlay */}
      <Transition.Child
        enter="transition-opacity ease duration-150"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition-opacity ease duration-150"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div
          onClick={() => disableSidebar()}
          className="bg-black bg-opacity-30 fixed inset-0"
        ></div>
      </Transition.Child>

      {/* Sliding sidebar */}
      <Transition.Child
        enter="transition ease duration-200 transform"
        enterFrom="translate-x-80"
        enterTo="translate-x-0"
        leave="transition ease duration-200 transform"
        leaveFrom="translate-x-0"
        leaveTo="translate-x-80"
      >
        <div className="fixed top-0 right-0 h-screen w-80 bg-white z-40 flex flex-col justify-between  p-2 pt-16">
          <Navigation />
          <BottomControls />
        </div>
      </Transition.Child>
    </Transition>
  );
};
