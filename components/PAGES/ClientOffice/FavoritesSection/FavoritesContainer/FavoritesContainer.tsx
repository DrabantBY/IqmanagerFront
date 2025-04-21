import { useSelector } from 'react-redux';
import { AppState } from '../../../../../store/store';
import FavoriteCardsGrid from '../../../Favorites/Components/FavoriteCardsGrid';
import FavoritesMenu from '../../../Favorites/Components/FavoritesMenu';

const FavoritesContainer = () => {
  const favoritesCount = useSelector(
    (state: AppState) => state.header.data.favoritesCount,
  );
  return (
    <div className="animate-fadein flex flex-col gap-y-3">
      <FavoriteCardsGrid />
      {favoritesCount > 0 && <FavoritesMenu />}
    </div>
  );
};

export default FavoritesContainer;
