import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import {
  Fragment,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  useEffect,
  useState,
} from 'react';
import { AvatarItem } from '../types/avatarItem';
import Link from 'next/link';

export type Anchor = 'top' | 'left' | 'bottom' | 'right';

interface DrawerProps {
  trigger?: ReactNode;
  directions?: Anchor[];
  items?: AvatarItem[];
  children?: ReactNode;
  isOpen: boolean;
  classNameBox?: string;
  classNameTrigger?: string;
  classNameItem?: string;
  isCloseOnBoxClick?: boolean;
  toggleGlobalDrawer?: (isOpen: boolean) => void;
}

function Drawer({
  items,
  directions = ['bottom'],
  trigger,
  children,
  isOpen,
  classNameBox,
  classNameTrigger,
  classNameItem,
  isCloseOnBoxClick,
  toggleGlobalDrawer,
}: DrawerProps) {
  const [state, setState] = useState({
    top: isOpen,
    left: isOpen,
    bottom: isOpen,
    right: isOpen,
  });

  useEffect(() => {
    setState({
      top: isOpen,
      left: isOpen,
      bottom: isOpen,
      right: isOpen,
    });
  }, [isOpen]);

  const toggleDrawer =
    (anchor: Anchor, open: boolean) => (event: KeyboardEvent | MouseEvent) => {
      if (
        event &&
        event.type === 'keydown' &&
        (event as KeyboardEvent).key !== 'Escape'
      ) {
        return;
      }
      setState({ ...state, [anchor]: open });
      toggleGlobalDrawer?.(open);
    };

  const boxContent = (
    <ul className="flex flex-col items-center gap-3 text-[13px]">
      {items?.map((item, index) => {
        if (item.href) {
          return (
            <Link
              href={item.href}
              key={`${item.href}-${index}`}
              className={classNameItem}
            >
              {item.content}
            </Link>
          );
        }
        return (
          <button
            key={`${item.content}-${index}`}
            onClick={item.onClick}
            className={classNameItem}
          >
            {item.content}
          </button>
        );
      })}
    </ul>
  );

  const list = (anchor: Anchor) => (
    <Box
      sx={{ width: anchor === 'top' || anchor === 'bottom' ? 'auto' : 300 }}
      role="presentation"
      onClick={isCloseOnBoxClick ? toggleDrawer(anchor, false) : undefined}
      onKeyDown={toggleDrawer(anchor, false)}
      className={classNameBox}
    >
      <>
        {!children && boxContent}
        {children && children}
      </>
    </Box>
  );

  return (
    <div>
      {directions.map((anchor) => (
        <Fragment key={anchor}>
          {trigger && (
            <button
              className={classNameTrigger}
              onClick={toggleDrawer(anchor, true)}
            >
              {trigger && trigger}
            </button>
          )}
          <SwipeableDrawer
            anchor={anchor}
            open={state[anchor]}
            onClose={toggleDrawer(anchor, false)}
            onOpen={toggleDrawer(anchor, true)}
          >
            {list(anchor)}
          </SwipeableDrawer>
        </Fragment>
      ))}
    </div>
  );
}
export default Drawer;
