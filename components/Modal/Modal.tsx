import React, { Fragment, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '../../store/store';
import { modalContentType, toggleModalOff } from '../../store/Modal/modalSlice';
import { Dialog, Transition } from '@headlessui/react';
import Request from './RequestModal/RequestModal';
import LanguageSelection from './LanguageAndLocation/LanguageSelection';
import ModalSuccess from './Components/ModalSuccess';
import NewOrderModal from './OrderModal/OrderModal';
import LocationSelectionForm from './LanguageAndLocation/LocationSelectionModal';
import SearchForm from './Search/SearchForm';
import ProceedRegistrationForm from './Auth/ProceedRegistrationForm/ProceedRegistrationForm';
import ResetPassword from './Auth/ResetPassword/ResetPassword';
import OrderSuccess from './OrderModal/OrderSuccess/OrderSuccess';
import PurchaseModal from './PurchaseModal/PurchaseModal';
import GetPerformerPhoneModal from './GetPerformerPhoneModal/GetPerformerPhoneModal';
import clsx from 'clsx';
import ProceedPerformerRegistrationForm from './Auth/ProceedRegistrationForm/ProceedPerformerRegistrationForm';
import FeedbackForm from './PerformerData/Forms/FeedbackForm';
import { CloseIcon } from '../UI/Icons';
import PerformerResetPassword from './Auth/ResetPassword/PerformerResetPassword/PerformerResetPassword';
import LoginFormGeneral from './Auth/LoginForm/LoginFormGeneral';
import RegistrationFormGeneral from './Auth/RegistrationForm/RegistrationFormGeneral';
import PerformerOrderInfo from './PerformerOrderInfo/ui/PerformerOrderInfo';


const Modal = () => {
  const dispatch = useDispatch();
  const modal = useSelector((state: AppState) => state.modal);
  const content = modal.content;
  const modalOpen = modal.open;

  // Add ref and initial focus for accessebility acording the docs of headless
  const refDiv = useRef(null);

  // when modal content is null, there is an ugly animation on modalClose. to fix it we keep prevContent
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
      // content === 'PERFORMER_DATA' ||
      content === 'REGISTER_PERSONAL_DATA' ||
      content === 'REGISTER' ||
      content === 'ORDER' ||
      content === 'EDIT_ORDER' ||
      content === 'PURCHASE' ||
      content === 'REGISTER_PERFORMER' ||
      content === 'PERFORMER_LOGIN' ||
      content === 'PERFORMER_REGISTER_PERSONAL_DATA' ||
      content === 'FEEDBACK_FORM'
    ) {
      return;
    }
    closeModal();
  }

  const selectedModal = (content: modalContentType) => {
    switch (content) {
      case 'REGISTER_PERSONAL_DATA':
        return <ProceedRegistrationForm />;
      case 'LOGIN':
        return <LoginFormGeneral />
      case 'REGISTER':
        return <RegistrationFormGeneral />
      case 'PERFORMER_REGISTER_PERSONAL_DATA':
        return <ProceedPerformerRegistrationForm />;
      case 'RESET_PASSWORD':
        return <ResetPassword />;
      case 'PERFORMER_RESET_PASSWORD':
        return <PerformerResetPassword />;
      case 'REQUEST':
        return <Request />;
      case 'LANGUAGE_SELECTION':
        return <LanguageSelection />;
      case 'LOCATION_SELECTION':
        return <LocationSelectionForm />;
      case 'SUCCESS':
        return <ModalSuccess />;
      case 'ORDER':
        return <NewOrderModal />;
      case 'GET_PERFORMER_PHONE':
        return <GetPerformerPhoneModal />;
      case 'ORDER_SUCCESS':
        return <OrderSuccess />;
      case 'EDIT_ORDER':
        return <NewOrderModal />;
      case 'SEARCH':
        return <SearchForm onClose={closeModal} />;
      case 'PURCHASE':
        return <PurchaseModal />;
      case 'FEEDBACK_FORM':
        return <FeedbackForm />;
      case 'PERFORMER_ORDER_INFO':
        return <PerformerOrderInfo />;
      case null:
        if (prevContent === null) {
          break;
        }
        return selectedModal(prevContent);
      default:
        return <div className="h-full w-full min-h-[500px] bg-white"></div>;
    }
  };

  return (
    <>
      <Transition appear show={modalOpen} as={Fragment}>
        <Dialog
          as="div"
          initialFocus={refDiv}
          className="fixed inset-0 z-50 overflow-y-auto"
          onClose={closeOnGrayshade}
        >
          <Dialog.Overlay
            className="fixed inset-0 bg-black opacity-40"
          />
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
              <Dialog.Overlay
                className="fixed inset-0"
              />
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
              enterFrom="opacity-0 scale-[0.98]"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-100"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-[0.98]"
            >
              <div
                data-id="modal-wrapper"
                className={clsx(
                  {
                    'max-w-6xl':
                      content !== 'SEARCH' &&
                      (content === 'PURCHASE' || prevContent === 'PURCHASE'),
                    'max-w-2xl': content !== 'SEARCH' && content !== 'PURCHASE',
                  },
                  'inline-block rounded-iqL relative lg:w-6/12 md:w-4/6 sm:w-full min-h-[50%] sm:min-h-0 xl:py-[48px] md:py-[38px] sm:my-8 align-middle transition-all transform bg-white',
                )}
              >
                {/* <button
                  className="absolute flex justify-center items-center hover:bg-slate-100 top-3 right-3 z-50"
                  onClick={closeModal}
                > */}
                <CloseIcon
                  className="absolute text-iqGray cursor-pointer hover:fill-iqDarkGray h-[18px] w-[18px] top-4 right-6 z-50"
                  onClick={closeModal}
                  width={18}
                  height={18}
                />
                {/* </button> */}
                <div
                  ref={refDiv}
                  className="h-full w-full flex items-start justify-center"
                >
                  {selectedModal(content)}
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
