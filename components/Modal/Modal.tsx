import React, { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppState } from "../../store/store";
import { modalContentType, toggleModalOff } from "../../store/Modal/modalSlice";
import { Dialog, Transition } from "@headlessui/react";
import Request from "./RequestModal/RequestModal";
import { XCircleIcon } from "@heroicons/react/solid";
import LanguageSelection from "./LanguageAndLocation/LanguageSelection";
import ModalSuccess from "./Components/ModalSuccess";
import PerformerDataModal from "./PerformerData/PerformerDataModal";
import NewOrderModal from "./OrderModal/OrderModal";
import LocationSelectionForm from "./LanguageAndLocation/LocationSelectionModal";
import LoginForm from "./Auth/LoginForm/LoginForm";
import SearchModal from "./Search/SearchModal";
import ProceedRegistrationForm from "./Auth/ProceedRegistrationForm/ProceedRegistrationForm";
import RegistrationForm from "./Auth/RegistrationForm/RegistrationForm";
import ResetPassword from "./Auth/ResetPassword/ResetPassword";
import OrderSuccess from "./OrderModal/OrderSuccess/OrderSuccess";
import PurchaseModal from "./PurchaseModal/PurchaseModal";
import GetPerformerPhoneModal from "./GetPerformerPhoneModal/GetPerformerPhoneModal";

const Modal = () => {
  const dispatch = useDispatch();
  const modal = useSelector((state: AppState) => state.modal);
  const content = modal.content;
  const modalOpen = modal.open;

  // when modal content is null, is created an ugly animation on modalClose. to fix it we keep prevContent
  const [prevContent, setPrevContent] = useState<modalContentType>(null);
  useEffect(() => {
    if (content !== null) {
      setPrevContent(content);
    }
  }, [content]);

  function closeModal() {
    dispatch(toggleModalOff());
  }

  function closeOnGrayshade() {
    if (
      content === "PERFORMER_DATA" ||
      content === "REGISTER_PERSONAL_DATA" ||
      content === "REGISTER" ||
      content === "ORDER" ||
      content === "EDIT_ORDER" ||
      content === "PURCHASE"
    ) {
      return;
    }
    closeModal();
  }

  const selectModal = (content: modalContentType) => {
    switch (content) {
      case "REGISTER_PERSONAL_DATA":
        return <ProceedRegistrationForm />;
      case "LOGIN":
        return <LoginForm />;
      case "REGISTER":
        return <RegistrationForm />;
      case "RESET_PASSWORD":
        return <ResetPassword />;
      case "REQUEST":
        return <Request />;
      case "LANGUAGE_SELECTION":
        return <LanguageSelection />;
      case "LOCATION_SELECTION":
        return <LocationSelectionForm />;
      case "SUCCESS":
        return <ModalSuccess />;
      case "ORDER":
        return <NewOrderModal />;
      case "GET_PERFORMER_PHONE":
        return <GetPerformerPhoneModal />;
      case "ORDER_SUCCESS":
        return <OrderSuccess />;
      case "EDIT_ORDER":
        return <NewOrderModal />;
      case "PERFORMER_DATA":
        return <PerformerDataModal />;
      case "SEARCH":
        return <SearchModal />;
      case "PURCHASE":
        return <PurchaseModal />;
      case null:
        if (prevContent === null) {
          break;
        }
        return selectModal(prevContent);
      default:
        return <div className="h-full w-full min-h-[500px] bg-white"></div>;
    }
  };

  return (
    <>
      <Transition appear show={modalOpen} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-50 overflow-y-auto "
          onClose={closeOnGrayshade}
        >
          <Dialog.Overlay className="fixed inset-0 bg-black opacity-40" />
          <div className="min-h-screen sm:px-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-150"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="ease-in duration-100"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Dialog.Overlay className="fixed inset-0" />
            </Transition.Child>

            {/* This element is to trick the browser into centering the modal contents. */}
            <span
              className="inline-block h-screen align-top sm:align-middle"
              aria-hidden="true"
            >
              &#8203;
            </span>
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-150"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-100"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <div
                className={`inline-block rounded-none relative w-full min-h-screen sm:min-h-0 p-2 sm:my-8 align-middle transition-all transform bg-white shadow-xl sm:rounded-lg ${
                  content === "SEARCH"
                    ? "md:max-w-lg"
                    : content === "PURCHASE"
                    ? "max-w-6xl"
                    : "max-w-2xl"
                }`}
              >
                <div className="h-full w-full flex items-start justify-center">
                  <button
                    className={`absolute border-0 outline-none ring-transparent flex flex-col justify-center items-center hover:bg-slate-100 rounded-full top-3 right-3 z-50`}
                    onClick={closeModal}
                  >
                    <XCircleIcon className="fill-slate-400/80 hover:fill-slate-500/80 h-8 w-8" />
                  </button>

                  {/* MODAL CONTENT */}
                  {selectModal(content)}
                </div>
              </div>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default Modal;
