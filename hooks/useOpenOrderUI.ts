import { useCallback } from 'react';
import { useSelector } from 'react-redux';
import { AppState, useAppDispatch } from 'store/store';
import { modalContentType, toggleModalOn } from 'store/Modal/modalSlice';
import { useOrderDrawerActions } from 'components/PAGES/Posts/model/slice/orderDrawerSlice';
import { useDeviceDetect } from 'hooks/useDeviceDetect';
import { selectedEventSlice, setSelectedEventId } from 'store/SelectedEvent/selectedEventSlice';
import { isAdminForBasketRole } from 'utils/isAdminForBasketRole';
import { OrderChildrenType } from 'components/PAGES/Posts/model/libs/getOrderDrawerChildren';

export const useOpenOrderUI = () => {
  const dispatch = useAppDispatch();
  const isMobile = useDeviceDetect();

  const { setIsOrderDrawerOpen, setOrderDrawerChildren } =
    useOrderDrawerActions();

  const selectedEvent = useSelector((state: AppState) => state.selectedEvent);
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const userRole = useSelector((state: AppState) => state.header.data.role);
  const isUserClient = userRole === 'ROLE_USER';
  const isAdmin = isAdminForBasketRole(userRole)

  const uiPresets: { modal: modalContentType, drawer: OrderChildrenType } = isAdmin
    ? { modal: 'ORDER_ADMIN', drawer: 'ORDER_CONTENT_ADMIN' }
    : { modal: 'ORDER',       drawer: 'ORDER_CONTENT'      };

    const open = useCallback(
      (postId: number) => {
        if (!(isUserClient || isAdmin) || !isLoggedIn) return;
  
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
        isLoggedIn,
        isUserClient,
        isAdmin,
        selectedEvent,
        uiPresets,
        dispatch,
        setIsOrderDrawerOpen,
        setOrderDrawerChildren,
      ],
    );
  
    return open;
  };