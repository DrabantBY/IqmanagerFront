import { useCallback, useEffect } from 'react';
import {
  fetchHeaderData,
  headerSlice,
  Role,
  setBasketIds,
  setFavoritesIds,
  updateHeaderBasketAndFavs,
} from '../../../../store/HeaderData/headerSlice';
import { useRouter } from 'next/router';
import {
  AppState,
  useAppDispatch,
  useAppSelector,
} from '../../../../store/store';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import { checkLocalStorage } from '../../../../hooks/useCheckLocalStorage';
import { getLSBasketIds } from '../../../../hooks/lsBasket/LSBasket';
import { getLsFavoritesIds } from '../../../../hooks/lsFavorites/LSFavorites';
import { HeaderMain } from './HeaderContents/HeaderMain';
import { USER_ROLE } from '../../../../consts/localStorage';
import { useScreenSize } from '@common/hooks';
import { useAvatarDrawerActions } from '../../AvatarDropdown/model/slice/avatarDrawerSlice';
import {
  ADMIN_SERVER_BASE,
  CLIENT_SERVER_BASE,
  PERFORMER_SERVER_BASE,
} from '../../../../consts/url';
import { useShowAlert } from '@common/hooks';

export interface LocationType {
  country: string;
  region: string;
  city: string;
}

const Header = () => {
  checkLocalStorage();
  const router = useRouter();
  const currentURL = router.asPath;
  const dispatch = useAppDispatch();
  const { showAlertError, showAlertInfo } = useShowAlert();
  const isMobile = useScreenSize();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const isLoggedIn = useAppSelector(
    (state: AppState) => state.header.isLoggedIn,
  );
  const headerName = useAppSelector(
    (state: AppState) => state.header.data.name,
  );
  const role = useAppSelector((state: AppState) => state.header.data.role);
  const isBlocked = useAppSelector(
    (state: AppState) => state.header.data.blockStatus,
  );
  const refetchBasketToggle = useAppSelector(
    (state: AppState) => state.header.refetchBasketToggle,
  );

  // Initial load: fetches data. If fails, set header data to the data in localStorage inside fetchHeaderData

  const handleLogout = useCallback(
    async (baseURL) => {
      try {
        const res = await fetch(`${baseURL}/api/logout`, {
          method: 'POST',
          credentials: 'include',
        });
        if (res.ok) {
          sessionStorage.setItem('justLoggedOut', 'true');
          sessionStorage.removeItem('sessionLoggedIn');
          localStorage.removeItem('token');
          dispatch(headerSlice.actions.clearHeader());
          router.push('/');
          document.cookie = 'userRole=; path=/; max-age=0';
        }
      } catch (error) {
        showAlertError('Ошибка');
      }
    },
    [dispatch, router],
  );

  // useEffect(() => {
  //   const baseUrl =
  //     role === 'ROLE_USER'
  //       ? `${CLIENT_SERVER_BASE}`
  //       : role === 'ROLE_PERFORMER'
  //         ? `${PERFORMER_SERVER_BASE}`
  //         : `${ADMIN_SERVER_BASE}`;
  //
  //   if (isBlocked) {
  //     showAlertInfo('Вы заблокированы на этом сайте');
  //
  //     handleLogout(baseUrl);
  //     return;
  //   }
  // }, [isBlocked, role, dispatch, handleLogout]);

  // useEffect(() => {
  //   let userRole = localStorage.getItem(USER_ROLE);
  //   if (userRole) {
  //     try {
  //       userRole = JSON.parse(userRole);
  //     } catch {
  //       console.log('Error parsing userRole from localStorage');
  //       userRole = null;
  //     }
  //   }
  //   dispatch(fetchHeaderData(userRole as Role));
  // }, [dispatch]);

  // useEffect(() => {
  //   if (!isLoggedIn) {
  //     dispatch(setFavoritesIds(getLsFavoritesIds() ?? []));
  //     dispatch(setBasketIds(getLSBasketIds() ?? []));
  //   }
  // }, [dispatch, isLoggedIn]);

  // useEffect(() => {
  //   if (isLoggedIn && !headerName && !isMobile) {
  //     if (role === 'ROLE_PERFORMER') {
  //       dispatch(toggleModalOn('PERFORMER_REGISTER_PERSONAL_DATA'));
  //     } else if (role === 'ROLE_USER') {
  //       dispatch(toggleModalOn('REGISTER_PERSONAL_DATA'));
  //     } else {
  //       return;
  //     }
  //   } else if (isLoggedIn && !headerName && isMobile) {
  //     if (role === 'ROLE_PERFORMER') {
  //       setDrawerChildren('PERFORMER_REGISTER_PERSONAL_DATA');
  //       setIsDrawerOpen(true);
  //     } else if (role === 'ROLE_USER') {
  //       setDrawerChildren('REGISTER_PERSONAL_DATA');
  //       setIsDrawerOpen(true);
  //     } else {
  //       return;
  //     }
  //   }
  // }, [
  //   dispatch,
  //   headerName,
  //   role,
  //   isLoggedIn,
  //   currentURL,
  //   isMobile,
  //   setDrawerChildren,
  //   setIsDrawerOpen,
  // ]);

  // refetch basket ids and favs in header if basketToggle changes
  // useEffect(() => {
  //   if (refetchBasketToggle === 0) {
  //     return;
  //   }
  //   dispatch(updateHeaderBasketAndFavs());
  // }, [dispatch, refetchBasketToggle]);

  return (
    <>
      <header>
        <HeaderMain />
      </header>
    </>
  );
};

export default Header;
