import { Fragment, ReactNode, memo } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { PopupsDirection } from './types/DropdownType';
import clsx from 'clsx';
import { CustomLink } from '../CustomLink/CustomLink';
import { AvatarItem } from '../types/avatarItem';

interface DropdownProps {
  className?: string;
  items: AvatarItem[];
  direction?: PopupsDirection;
  trigger?: ReactNode;
}

const directionClasses: Record<PopupsDirection, string> = {
  bottomL: 'top-full mt-2 right-0',
  bottomR: 'top-full mt-2 left-0',
  topR: 'bottom-full mb-2 left-0',
  topL: 'bottom-full mb-2 right-0',
};

export const Dropdown = memo(function Dropdown(props: DropdownProps) {
  const { items, direction = 'bottomR', trigger } = props;

  return (
    <Menu
      as="div"
      className="z-[10000] relative transition-all duration-200 ease-out h-[40px]"
    >
      <Menu.Button
        className={clsx(
          'flex shrink-0 rounded-full bg-iqBg',
          'hover:bg-white',
          'items-center justify-center cursor-pointer',
          '2xl:h-10 2xl:w-10 h-9 w-9',
          'transition-colors duration-200',
          'outline-none focus:outline-none focus-visible:outline-none',
        )}
      >
        {trigger}
      </Menu.Button>

      <Transition
        as={Fragment}
        enter="duration-200 ease-out transition"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition duration-200 ease-out"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <Menu.Items
          className={clsx(
            'absolute z-50 flex flex-col w-max bg-iqBlueColor rounded-iqL text-lg pb-3 overflow-hidden outline-none focus:outline-none focus-visible:outline-none',
            directionClasses[direction],
          )}
        >
          {items?.map((item) => {
            const itemClasses = clsx(
              'py-[10px] px-[10px] w-full text-white cursor-pointer text-center transition-colors',
              item.className,
              item.disabled && 'opacity-70',
              'hover:bg-iqAccentColor hover:text-iqBlueColor',
            );

            if (item.href) {
              return (
                <Menu.Item key={`${item.content}-${direction}`}>
                  {({ active }) => (
                    <CustomLink
                      href={item.href}
                      className={clsx(
                        itemClasses,
                        active && 'bg-iqAccentColor text-iqBlueColor',
                      )}
                    >
                      {item.content}
                    </CustomLink>
                  )}
                </Menu.Item>
              );
            }

            return (
              <Menu.Item key={`${item.content}-${direction}`}>
                {({ active }) => (
                  <button
                    type="button"
                    disabled={item.disabled}
                    onClick={item.onClick}
                    className={clsx(itemClasses, active && 'bg-iqShadow')}
                  >
                    {item.content}
                  </button>
                )}
              </Menu.Item>
            );
          })}
        </Menu.Items>
      </Transition>
    </Menu>
  );
});
