import { ReactNode, memo } from 'react';
import { Menu, Transition } from '@headlessui/react';
import { PopupsDirection } from './types/DropdownType';
import clsx from 'clsx';
import st from './Dropdown.module.scss';
import { CustomLink } from '../CustomLink/CustomLink';
import { AvatarItem } from '../types/avatarItem';

interface DropdownProps {
  className?: string;
  items: AvatarItem[];
  direction?: PopupsDirection;
  trigger?: ReactNode;
}

export const Dropdown = memo(function Dropdown(props: DropdownProps){
  const { items, direction = 'bottomR', trigger } = props;

  return (
    <Menu as="div" className="relative transition-all duration-200 ease-out z-[10000]">
      <Menu.Button
        className={clsx(st.trigger, 'transition-all duration-200 ease-out')}
      >
        {trigger}
      </Menu.Button>

      <Transition
        enter="duration-200 ease-out transition"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition duration-200 ease-out"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <Menu.Items
          className={clsx(
            st.dropdownMenu,
            [st[direction]],
          )}
        >
          {items?.map((item) => {
            if (item.href) {
              return (
                <Menu.Item key={`${item.content}-${direction}` as string}>
                  {({active}) => (
                    <CustomLink
                      href={item.href}
                      className={clsx(
                        st.item,
                        item.className,
                        active && 'bg-iqShadow',
                        'inline-block hover:bg-iqShadow transition-colors',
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
                {({ active })=>(
                  <button
                  type="button"
                  disabled={item.disabled}
                  onClick={item.onClick}
                  className={clsx(
                    st.item,
                    item.className,
                    active && 'bg-iqShadow',
                    'hover:bg-iqShadow transition-colors',
                  )}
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
