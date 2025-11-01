import CheckIcon from 'public/assets/svg/check.svg';
import CloseIcon from 'public/assets/svg/close.svg';

interface Props {
  verified: boolean;
}

export const FieldVerified = ({ verified }: Props) => {
  return (
    <div className={'absolute animate-fadein -right-10'}>
      {verified && <CheckIcon className="fill-green-400 h-7 w-7" />}
      {!verified && <CloseIcon className="fill-red-400 h-7 w-7" />}
    </div>
  );
};
