import SearchIcon from 'public/assets/svg/search.svg';
import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useWait } from '../../../../hooks/useWait';
import { useGetFavoritesQuery } from '../../../../store/api/iqmApi';
import { AppState } from '../../../../store/store';
import { Drawer } from '../../../UI/Drawer';
import ErrorContainer from '../../../UI/Errors/ErrorContainer';
import LoaderAbsolute from '../../../UI/Loaders/LoaderAbsolute';
import { CardContentDataInterface } from '../../../UI/PostCard/components/CardContent';
import PreviewCard from '../../../UI/PostCard/PreviewCard';
import { getOrderDrawerChildren } from '../../Posts/model/libs/getOrderDrawerChildren';
import { useOrderDrawerState } from '../../Posts/model/selectors/orderDrawerSelectors';
import { useOrderDrawerActions } from '../../Posts/model/slice/orderDrawerSlice';

const FavoriteCardsGrid = () => {
  const dispatch = useDispatch();

  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const favorites = useSelector(
    (state: AppState) => state.header.data.favoritesIds,
  );
  const { wait } = useWait(400);
  const { isOpen, children: drawerChildrenContent } = useOrderDrawerState();
  const { setIsOrderDrawerOpen } = useOrderDrawerActions();

  const toggleGlobalDrawer = useCallback(
    (isOpen: boolean) => {
      dispatch(setIsOrderDrawerOpen(isOpen));
    },
    [dispatch, setIsOrderDrawerOpen],
  );

  const { data, isLoading, error } = useGetFavoritesQuery(
    {
      favoritesArray: !isLoggedIn ? undefined : favorites,
    },
    {
      refetchOnMountOrArgChange: true,
      refetchOnFocus: true,
    },
  );

  // a buffer to keep unliked offline cards if user wants to like them again
  const [bufferOfflineIds, setBufferOfflineIds] = useState<
    CardContentDataInterface[]
  >([]);

  useEffect(() => {
    if (data && bufferOfflineIds.length === 0) {
      setBufferOfflineIds(data);
    }
  }, [bufferOfflineIds.length, data]);

  return (
    <>
      <div className="w-full h-full min-h-[50vh] relative">
        {(isLoading || wait) && (
          <LoaderAbsolute size="lg" borderColor={'border-slate-300/80'} />
        )}
        {data && data.length > 0 && !wait && (
          <div className="animate-fadein flex flex-col self-stretch lg:gap-y-[24px] md:gap-y-[18px] sm:gap-y-5">
            {data.map((item) => (
              <PreviewCard
                key={`favItem-offline-${item.id}`}
                id={item.id}
                parentData={item}
              />
            ))}
          </div>
        )}
        {error && !wait && bufferOfflineIds.length === 0 && (
          <ErrorContainer
            title="В избранном ничего нет"
            icon={<SearchIcon />}
          />
        )}
        {data &&
          data.length === 0 &&
          !wait &&
          !error &&
          bufferOfflineIds.length === 0 && (
            <ErrorContainer
              title="В избранном ничего нет"
              icon={<SearchIcon />}
            />
          )}
      </div>
      <Drawer
        isOpen={isOpen}
        directions={['bottom']}
        toggleGlobalDrawer={toggleGlobalDrawer}
        classNameBox="bg-white p-[10px]"
      >
        {drawerChildrenContent && getOrderDrawerChildren(drawerChildrenContent)}
      </Drawer>
    </>
  );
};

export default FavoriteCardsGrid;
