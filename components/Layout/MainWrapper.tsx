// import clsx from 'clsx';

interface IMainWrapperProps {
  children: React.ReactNode;
  isCmsPage?: boolean;
}

export const MainWrapper = ({
  children,
  // isCmsPage = false,
}: IMainWrapperProps) => {
  return (
    <main
      // className={clsx(
      //   {
      //     'bg-neutral-100 min-h-[100vh]': isCmsPage,
      //     'px-3 md:px-6 lg:px-10 bg-slate-50/50 min-h-[800px]': !isCmsPage,
      //   },
      //   'scroll-smooth animate-fadein w-full h-full shrink-0 flex flex-col items-center justify-start box-border',
      // )}
    >
      {children}
    </main>
  );
};
