import type { AppState } from 'store/store';

import { useCallback } from 'react';

import { ROLE_TYPE_ENUM } from '@common/enums';
import { useScreenSize } from '@common/hooks';
import { selectUserLogged, selectUserRole } from '@common/redux';

import {
  selectedEventSlice,
  setSelectedEventId,
} from 'store/SelectedEvent/selectedEventSlice';
import { useAppSelector, useAppDispatch } from 'store/store';
import { modalContentType, toggleModalOn } from 'store/Modal/modalSlice';

import { isAdminForBasketRole } from 'utils/isAdminForBasketRole';
import { useOrderDrawerActions } from 'components/PAGES/Posts/model/slice/orderDrawerSlice';
import { OrderChildrenType } from 'components/PAGES/Posts/model/libs/getOrderDrawerChildren';

export const useOpenOrderUI = () => {
  const dispatch = useAppDispatch();
  const isMobile = useScreenSize();

  const { setIsOrderDrawerOpen, setOrderDrawerChildren } =
    useOrderDrawerActions();

  const selectedEvent = useAppSelector(
    (state: AppState) => state.selectedEvent,
  );
  const logged = useAppSelector(selectUserLogged);
  const role = useAppSelector(selectUserRole);
  const isUserClient = role === ROLE_TYPE_ENUM.CUSTOMER || role === null;
  const isAdmin = isAdminForBasketRole(role);

  const uiPresets: { modal: modalContentType; drawer: OrderChildrenType } =
    isAdmin
      ? { modal: 'ORDER_ADMIN', drawer: 'ORDER_CONTENT_ADMIN' }
      : { modal: 'ORDER', drawer: 'ORDER_CONTENT' };

  return useCallback(
    (postId: number) => {
      if (!(isUserClient || isAdmin) || !logged) return;

      if (postId !== selectedEvent.id) {
        dispatch(selectedEventSlice.actions.reset());
      }
      dispatch(setSelectedEventId(postId));

      if (isMobile) {
        setIsOrderDrawerOpen(true);
        setOrderDrawerChildren(uiPresets.drawer);
      } else {
        dispatch(toggleModalOn(uiPresets.modal));
      }
    },
    [
      isMobile,
      logged,
      isUserClient,
      isAdmin,
      selectedEvent,
      uiPresets,
      dispatch,
      setIsOrderDrawerOpen,
      setOrderDrawerChildren,
    ],
  );
};
