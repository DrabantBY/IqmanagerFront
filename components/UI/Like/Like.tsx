import { HeartIcon } from '@heroicons/react/outline';
import clsx from 'clsx';

interface LikeProps {
  postInFavorites?: boolean;
  handleLikeClick?: (id: number) => void;
  id?: number;
}

export const Like: React.FC<LikeProps> = ({
  id,
  postInFavorites,
  handleLikeClick,
}) => {
  return (
    <button
      className={clsx(
        { 'bg-iqPurple': postInFavorites },
        'w-10 h-10 bg-iqBg group hover:bg-iqPurple rounded-full flex shrink-0 items-center justify-center cursor-pointer transition-all',
      )}
      onClick={() => {
        if (handleLikeClick && typeof id === 'number') {
          handleLikeClick(id);
        }
      }}      
    >
      <HeartIcon
        width={20}
        height={20}
        className={clsx(
          {
            'stroke-iqGradientColor': postInFavorites,
            'group-hover:stroke-iqGradientColor fill-transparent text-iqGray':
              !postInFavorites,
          },
          'transition-all active:scale-110 active:-translate-y-[2px] duration-75',
        )}
      />
    </button>
  );
};
