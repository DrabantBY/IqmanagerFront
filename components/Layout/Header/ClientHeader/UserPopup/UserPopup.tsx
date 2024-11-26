import { Popover, Transition } from '@headlessui/react';
import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import { Role } from '../../../../../store/HeaderData/headerSlice';

interface Props {
  userName: string;
  userRole?: Role;
}
const UserPopup = ({ userName }: Props) => {
  const { t } = useTranslation('common');

  return (
    <Popover className="relative z-10">
      <Popover.Button
        className={
          'h-full w-auto px-3 py-2 text-glow-yellow hover:bg-yellow-50/30 transition-all rounded-full'
        }
      >
        {userName}
      </Popover.Button>

      <Transition
        enter="transition duration-100 ease-out "
        enterFrom="transform scale-95 opacity-0"
        enterTo="transform scale-100 opacity-100 "
        leave="transition duration-75 ease-out"
        leaveFrom="transform scale-100 opacity-100 "
        leaveTo="transform scale-95 opacity-0"
      >
        <Popover.Panel className="absolute cursor-default p-4 -left-[100%] translate-y-4 flex flex-col items-center justify-end h-auto w-52 rounded-md bg-white shadow-xl ">
          {({ close }) => (
            <Link href="/office" passHref>
              <button
                onClick={() => close()}
                className="py-3 px-5 w-full text-sm transition-colors text-slate-900 hover:text-orange-500 rounded-lg font-medium"
              >
                {t('client-office')}
              </button>
            </Link>
          )}
        </Popover.Panel>
      </Transition>
    </Popover>
  );
};

export default UserPopup;
