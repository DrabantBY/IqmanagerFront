import React, { FC, Fragment, ReactNode } from 'react';
import clsx from 'clsx';
import { Dialog, Transition } from '@headlessui/react';
import XCircleIcon from 'public/assets/svg/close.svg';

interface ModalProps {
  className?: string;
  isOpen?: boolean;
  onClose?: () => void;
  children: ReactNode;
}

export const Modal: FC<ModalProps> = (props) => {
  const { className, children, isOpen, onClose } = props;

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-50 overflow-y-auto "
        onClose={() => onClose?.()}
      >
        <div className="fixed inset-0 bg-black opacity-40" aria-hidden="true" />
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
            <div className="fixed inset-0" aria-hidden="true" />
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
              className={clsx(
                'inline-block rounded-none relative min-h-screen sm:min-h-0 p-5 sm:my-8 align-middle transition-all transform bg-white shadow-xl sm:rounded-lg',
                className,
              )}
            >
              <button
                className="absolute border-0 outline-none ring-transparent flex flex-col justify-center items-center hover:bg-slate-100 rounded-full top-3 right-3 z-50"
                onClick={onClose}
              >
                <XCircleIcon className="fill-slate-400/80 hover:fill-slate-500/80 h-8 w-8" />
              </button>
              <div className="h-full w-full flex items-start justify-center">
                {children}
              </div>
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
};
