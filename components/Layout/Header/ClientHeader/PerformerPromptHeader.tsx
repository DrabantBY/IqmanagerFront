import { UserIcon, XIcon } from '@heroicons/react/outline';
import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleModalOn } from '../../../../store/Modal/modalSlice';
import React from 'react';

const PerformerPromptHeader = () => {
  const router = useRouter();
  const [showPerformerPrompt, setShowPerformerPrompt] = useState(true);
  const { t } = useTranslation('common');
  const dispatch = useDispatch();

  const currentURL = router.asPath;

  useEffect(() => {
    if (currentURL === '/') {
      setShowPerformerPrompt(true);
    } else {
      setShowPerformerPrompt(false);
    }
  }, [currentURL]);

  const hidePrompt = () => {
    setShowPerformerPrompt(false);
  };

  const openPerformerRegistrationModal = () => {
    dispatch(toggleModalOn('REGISTER_PERFORMER'));
  };

  // const handleSuccessfulLogin = () => {
  // dispatch(toggleModalOn("PERFORMER_LOGIN"));

  // const handleSuccessfulRegistration = () => {
  //   router.push("/backoffice");
  // }

  // const handleSuccessfulLogin = () => {
  //   router.push("/backoffice");
  // }

  return (
    <div
      style={{
        height: `${showPerformerPrompt ? 40 : 0}px`,
      }}
      className="w-full transition-all from-black via-black to-gray-800 bg-gradient-to-b"
    >
      <div className="w-full max-w-8xl h-full mx-auto">
        <div className="h-full mx-3 md:mx-6 lg:mx-10 xl:mx-0 flex items-center justify-end">
          {/* <Link passHref href={"/backoffice"}> */}
          <div
            onClick={() => {
              openPerformerRegistrationModal();
              // handleSuccessfulRegistration()
              // router.push("/backoffice");
              // handleSuccessfulLogin()
              //   router.push("/backoffice")
              // }
              // router.push("/backoffice");
            }}
            className="font-medium  justify-between flex py-[6px] px-3 transition-colors hover:bg-neutral-700 rounded shadow-white text-sm cursor-pointer mr-6 hover:text-white text-white"
          >
            <div>{t('performer-entry')}</div>
            <UserIcon className="ml-2 h-5 w-5 text-white" />
          </div>
          {/* </Link> */}
          <div onClick={hidePrompt} className="pl-2 cursor-pointer">
            <XIcon className="h-9 w-9 p-2 rounded transition-colors hover:bg-neutral-700 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformerPromptHeader;
