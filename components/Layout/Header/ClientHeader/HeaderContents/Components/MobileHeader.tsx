'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import dynamic from 'next/dynamic';
import clsx from 'clsx';
import { useAvatarDrawerActions } from '../../../../AvatarDropdown/model/slice/avatarDrawerSlice';
import { useDispatch } from 'react-redux';
import { toggleModalOn } from 'store/Modal/modalSlice';
import { useDeviceDetect } from 'hooks/useDeviceDetect';

const DynamicRightMenuButtons = dynamic(() => import('./RightMenuButtons'), {
  ssr: false,
});

const MobileHeader = () => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const isMobile = useDeviceDetect();
  const { setIsDrawerOpen, setDrawerChildren } = useAvatarDrawerActions();

  const handleRequest = (e?: React.MouseEvent) => {
    e?.preventDefault();

    if (isMobile) {
      setDrawerChildren('REQUEST');
      setIsDrawerOpen(true);
    } else {
      dispatch(toggleModalOn('REQUEST'));
    }
  };

  const toggleDrawer = (state: boolean) => () => setOpen(state);

  return (
    <div className="flex gap-[20px] justify-between items-start w-full h-full md:hidden bg-white z-50 pt-[20px] font-semibold font-interTight">
      <IconButton onClick={toggleDrawer(true)}>
        <MenuIcon fontSize="large" className="text-iqBlueColor" />
      </IconButton>

      <Link
        href="/"
        className="flex w-[150px] h-[130px] shrink-0 items-center p-0 relative hover:scale-105 transition-transform duration-200"
      >
        <Image
          priority
          alt="iqmanager logo"
          fill
          src="/assets/redesigned/logo/logo.png"
          sizes="150px"
        />
      </Link>

      <div className="flex">
        <DynamicRightMenuButtons />
      </div>

      <Drawer anchor="left" open={open} onClose={toggleDrawer(false)}>
        <div className="w-[260px] p-4 flex flex-col gap-4 font-semibold font-interTight text-iqBlueColor">
          <div className="flex justify-end">
            <IconButton onClick={toggleDrawer(false)}>
              <CloseIcon />
            </IconButton>
          </div>

          <Link href="/categories" onClick={toggleDrawer(false)}>
            Каталог
          </Link>
          <Link href="/project-history" onClick={toggleDrawer(false)}>
            О нас
          </Link>
          <Link href="/contacts" onClick={toggleDrawer(false)}>
            Контакты
          </Link>
          <button
            type="button"
            onClick={(e) => {
              setOpen(false);
              handleRequest(e);
            }}
            className={clsx(
              'w-[206px] h-[35px] cursor-pointer transition-all duration-200',
              'bg-iqGreenColor flex justify-center items-center rounded-iqXL',
              'hover:bg-iqBlueColor hover:text-iqAccentColor',
            )}
          >
            решите за меня :)
          </button>
        </div>
      </Drawer>
    </div>
  );
};

export default MobileHeader;
