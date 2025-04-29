import { CogIcon } from '@heroicons/react/solid';
import { useRouter } from 'next/router';
import Button from '../Buttons/Button';
import ErrorContainer from './ErrorContainer';

const WorkInProgress = () => {
  const router = useRouter();
  const returnHome = () => {
    router.push('/');
  };
  return (
    <ErrorContainer title="Мы работаем над этой страницей" icon={<CogIcon />}>
      <Button
        type="button"
        style="FANCY"
        onClick={returnHome}
        title="На главную"
      />
      {/* <div className="mt-16 mb-32 w-full">
        <SearchBar />
        <CategoriesGrid />
      </div> */}
    </ErrorContainer>
  );
};

export default WorkInProgress;
