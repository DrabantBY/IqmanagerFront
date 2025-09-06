import clsx from 'clsx';

import { useRouter } from 'next/router';
import { useCallback, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { adminRoles } from '../../../consts/adminRoles';
import {
  ADMIN_SERVER_BASE,
  CLIENT_SERVER_BASE,
  PERFORMER_SERVER_BASE,
} from '../../../consts/url';
import { useDeviceDetect } from '../../../hooks/useDeviceDetect';
import { headerSlice } from '../../../store/HeaderData/headerSlice';
import { toggleModalOn } from '../../../store/Modal/modalSlice';

import { AppState, useAppDispatch } from '../../../store/store';
import Drawer, { Anchor } from '../../UI/Drawer/Drawer';
import { Dropdown } from '../../UI/Dropdown/Dropdown';
import { UserIcon } from '../../UI/Icons';
import { AvatarItem } from '../../UI/types/avatarItem';
import {
  getAdminDropdownItems,
  getClientDropdownItems,
  getInitialDropdownItems,
  getPerformerDropdownItems,
} from './model/libs/getAvatarItems';
import { getDrawerChildren } from './model/libs/getDrawerChildren';
import { useAvatarDrawerState } from './model/selectors/avatarDrawerselectors';
import { useAvatarDrawerActions } from './model/slice/avatarDrawerSlice';
import { useShowAlert } from '@common/hooks';

const directions: Anchor[] = ['bottom'];

interface AvatarDropdownProps {
  className?: string;
}

export const AvatarDropdown = (props: AvatarDropdownProps) => {
  const { className } = props;

  const dispatch = useAppDispatch();
  const { showAlertError } = useShowAlert();
  const isMobile = useDeviceDetect();
  const { push } = useRouter();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const { isOpen, children: drawerChildrenContent } = useAvatarDrawerState();

  const { isLoggedIn, data } = useSelector((state: AppState) => state.header);

  const { name: headerDataName, role: userRole } = data;

  const isUserPerformer = userRole === 'ROLE_PERFORMER';
  const isUserClient = userRole === 'ROLE_USER';
  const isAdmin =
    Array.isArray(userRole) &&
    userRole.some((role) => adminRoles.includes(role));

  const userName = headerDataName ?? '';

  const userRoleString = isUserPerformer
    ? 'исполн.'
    : isUserClient
      ? 'заказчик'
      : isAdmin
        ? 'админ'
        : '';

  const userDropdownTitle = `${userName} (${userRoleString})`;

  const handleGlobalDrawer = useCallback(
    (isOpen: boolean) => {
      dispatch(setIsDrawerOpen(isOpen));
    },
    [dispatch, setIsDrawerOpen],
  );

  const handleLoginBtn = useCallback(() => {
    if (isMobile) {
      setDrawerChildren('LOGIN');
      setIsDrawerOpen(true);
    } else {
      dispatch(toggleModalOn('LOGIN'));
    }
  }, [dispatch, isMobile, setIsDrawerOpen, setDrawerChildren]);

  const handleSignInBtn = useCallback(() => {
    if (isMobile) {
      setDrawerChildren('REGISTER');
      setIsDrawerOpen(true);
    } else {
      dispatch(toggleModalOn('REGISTER'));
    }
  }, [dispatch, isMobile, setIsDrawerOpen, setDrawerChildren]);

  const handleLogout = useCallback(async () => {
    const baseURL = isUserPerformer
      ? `${PERFORMER_SERVER_BASE}`
      : isUserClient
        ? `${CLIENT_SERVER_BASE}`
        : `${ADMIN_SERVER_BASE}`;
    try {
      const res = await fetch(`${baseURL}/api/logout`, {
        method: 'POST',
        credentials: 'include',
      });
      if (res.ok) {
        sessionStorage.setItem('justLoggedOut', 'true');
        sessionStorage.removeItem('sessionLoggedIn');
        localStorage.setItem('USER_ROLE', 'ROLE_USER');
        dispatch(headerSlice.actions.clearHeader());
        push('/');
        document.cookie = 'userRole=; path=/; max-age=0';
      }
    } catch (error) {
      showAlertError('Ошибка');
    }
  }, [dispatch, isUserClient, isUserPerformer, push]);

  const avatarItems: AvatarItem[] = useMemo(() => {
    if (!isLoggedIn) {
      return getInitialDropdownItems(handleLoginBtn, handleSignInBtn);
    }
    if (isLoggedIn && isUserPerformer) {
      return getPerformerDropdownItems(userDropdownTitle, handleLogout);
    }
    if (isLoggedIn && isUserClient) {
      return getClientDropdownItems(userDropdownTitle, handleLogout);
    }
    if (isLoggedIn && isAdmin) {
      return getAdminDropdownItems(userDropdownTitle, handleLogout);
    }
    return [];
  }, [
    isLoggedIn,
    isUserPerformer,
    isUserClient,
    isAdmin,
    handleLoginBtn,
    handleSignInBtn,
    handleLogout,
    userDropdownTitle,
  ]);

  if (isMobile) {
    return (
      <Drawer
        isOpen={isOpen}
        isCloseOnBoxClick={!!headerDataName && !drawerChildrenContent}
        items={avatarItems}
        directions={directions}
        classNameBox={clsx(
          drawerChildrenContent
            ? 'bg-white rounded-t-iqM py-6 px-5 flex justify-center items-center'
            : 'bg-iqBlueColor rounded-t-iqM flex justify-center items-center',
        )}
        classNameItem={clsx(
          drawerChildrenContent
            ? ''
            : 'py-[10px] px-[10px] w-full text-white cursor-pointer text-center focus-within:text-transparent bg-iqBlueColor ',
        )}
        classNameTrigger={clsx(
          'flex shrink-0 rounded-full bg-white',
          'items-center justify-center cursor-pointer',
          'h-[28px] w-[30px] transition-colors duration-200',
          'hover:bg-iqBlueColor',
          className,
        )}
        trigger={
          <UserIcon
            width={25}
            height={25}
            className="text-iqBlueColor transition-colors duration-200  hover:text-iqAccentColor"
          />
        }
        toggleGlobalDrawer={handleGlobalDrawer}
      >
        {drawerChildrenContent && getDrawerChildren(drawerChildrenContent)}
      </Drawer>
    );
  }
  return (
    <Dropdown
      items={avatarItems}
      direction="bottomL"
      trigger={
        <UserIcon
          width={25}
          height={25}
          className="text-iqBlueColor stroke-[2px] transition-colors duration-200  hover:text-iqAccentColor"
        />
      }
    />
  );
};
