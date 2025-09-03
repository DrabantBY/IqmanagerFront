import { useEffect } from 'react';

import { USER_ROLE } from '../../consts/localStorage';
import { fetchHeaderData, Role } from '../../store/HeaderData/headerSlice';
import { useAppDispatch } from '../../store/store';

interface ILayoutProps {
  children?: React.ReactNode;
}

export const AdminLayout = ({ children }: ILayoutProps) => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    // const userRole = localStorage.getItem(USER_ROLE) as Role;
    // dispatch(fetchHeaderData(userRole));

    let userRole = localStorage.getItem(USER_ROLE);
    if (userRole) {
      try {
        userRole = JSON.parse(userRole);
      } catch {
        console.log('Error parsing userRole');
      }
    }
    dispatch(fetchHeaderData(userRole as Role));
  }, [dispatch]);

  return <>{children}</>;
};
