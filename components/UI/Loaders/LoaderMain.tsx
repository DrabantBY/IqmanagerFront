import LoaderAbsolute from './LoaderAbsolute';

// main loader for cases when whole page is loading
export const LoaderMain = () => {
  return (
    <LoaderAbsolute
      size="lg"
      bgColor="min-h-[80vh]"
      borderColor="border-slate-300/80"
    />
  );
};
