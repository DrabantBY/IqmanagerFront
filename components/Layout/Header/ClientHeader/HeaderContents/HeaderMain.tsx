import LeftLinks from './Components/LeftLinks';
import dynamic from 'next/dynamic';
// import { useRouter } from 'next/router';

export const HeaderMain = () => {
  // const { asPath } = useRouter();
  // const isCMSPage = asPath.includes('/cms');
  // const [searchInput] = useState('');
  // // debounce user search input to limit requests
  // const debouncedSearchInput = useDebounce<string>(searchInput, 500);
  // const { isFetching } = useSearchPostsQuery(
  //   {
  //     searchEntry: debouncedSearchInput,
  //     page: 1,
  //     quantity: 10,
  //   },
  //   {
  //     skip: searchInput.length === 0,
  //     refetchOnMountOrArgChange: true,
  //   },
  // );

  // const [searchDelay, setSearchDelay] = useState(false);

  // useEffect(() => {
  //   if (isFetching) {
  //     setSearchDelay(true);
  //   }
  //   let timer;
  //   if (searchDelay) {
  //     timer = setTimeout(() => {
  //       setSearchDelay(false);
  //     }, 400);
  //   }
  //   return () => {
  //     clearTimeout(timer);
  //   };
  // }, [isFetching, searchDelay]);

  return (
    <>
      {/* xl:mb-[48px] md:mb-[38px] sm:mb-6*/}
        <div className="header__container flex md:items-center md:flex-row md:justify-between sm:flex-col sm:justify-between md:py-[15px] sm:pt-6 sm:pb-5 2xl:gap-[147px] xl:gap-[90px] lg:gap-[68px] md:gap-[14px] sm:gap-[25px] w-full bg-white md:rounded-iqXXL sm:rounded-b-iqM">
          <LeftLinks />
          <DynamicHeaderContents />
          {/* <DynamicHeaderContents searchInput={searchInput} /> */}
        </div>
    </>
  );
};

// const DynamicUserData = dynamic(
//   () => import('../HeaderContents/Components/UserData'),
// );
// const DynamicSearching = dynamic(
//   () => import('../HeaderContents/Components/Searching'),
// );
const DynamicRightMenuButtons = dynamic(
  () => import('../HeaderContents/Components/RightMenuButtons'),
);
const DynamicTel = dynamic(
  () => import('../HeaderContents/Components/OrganizationPhone'),
);

const DynamicHeaderContents = () => {
  return (
    <div className="flex items-center sm:justify-evenly md:gap-[8px] lg:gap-6">
      <DynamicTel />
      {/* <DynamicSearching searchInput={searchInput} /> */}
      {/* <DynamicRightMenuButtons searchInput={searchInput} /> */}
      <DynamicRightMenuButtons />
      {/* <DynamicUserData /> */}
    </div>
  );
};
