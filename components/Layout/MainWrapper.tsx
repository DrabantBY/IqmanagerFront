interface IMainWrapperProps {
  children: React.ReactNode;
  isCmsPage?: boolean;
}

export const MainWrapper = ({
  children,
  isCmsPage = false,
}: IMainWrapperProps) => {
  return (
    <main
      className={`scroll-smooth animate-fadein relative  w-full h-full  shrink-0 flex flex-col items-center justify-start box-border ${
        isCmsPage
          ? "bg-neutral-100 min-h-[100vh]"
          : "px-3 md:px-6 lg:px-10 bg-slate-50/50 min-h-[800px]"
      }`}
    >
      {children}
    </main>
  );
};
