import { SearchIcon } from "@heroicons/react/outline";
import { useTranslation } from "next-i18next";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useWait } from "../../../../hooks/useWait";
import { useGetFavoritesQuery } from "../../../../store/api/iqmApi";
import { AppState } from "../../../../store/store";
import ErrorContainer from "../../../UI/Errors/ErrorContainer";
import LoaderAbsolute from "../../../UI/Loaders/LoaderAbsolute";
import { CardContentDataInterface } from "../../../UI/PostCard/CardContent";
import PreviewCard from "../../../UI/PostCard/PreviewCard";

const FavoriteCardsGrid = () => {
  const { t } = useTranslation("favorites");
  const isLoggedIn = useSelector((state: AppState) => state.header.isLoggedIn);
  const favorites = useSelector(
    (state: AppState) => state.header.data.favoritesIds
  );
  const { wait } = useWait(400);

  const { data, isLoading, error } = useGetFavoritesQuery(
    {
      favoritesArray: isLoggedIn ? null : favorites,
    },
    {
      refetchOnMountOrArgChange: true,
    }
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
      <div className="w-full h-full min-h-[50vh]  relative">
        {(isLoading || wait) && (
          <LoaderAbsolute size="lg" borderColor={"border-slate-300/80"} />
        )}
        {data && !wait && (
          <div className="w-full animate-fadein h-fit grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-8 md:gap-y-10 lg:grid-cols-3 xl:grid-cols-4 8xl:grid-cols-5">
            {bufferOfflineIds.map((item) => (
              <PreviewCard
                key={`favItem-offline-${item.id}`}
                id={item.id}
                parentData={item}
              />
            ))}
          </div>
        )}
        {error && !wait && bufferOfflineIds.length === 0 && (
          <ErrorContainer title={t("favorites-empty")} icon={<SearchIcon />} />
        )}
        {data &&
          data.length === 0 &&
          !wait &&
          !error &&
          bufferOfflineIds.length === 0 && (
            <ErrorContainer
              title={t("favorites-empty")}
              icon={<SearchIcon />}
            />
          )}
      </div>
    </>
  );
};

export default FavoriteCardsGrid;
