import NavPannel from './Components/NavPannel';

export const HeaderMain = () => {
  return (
    <>
      <div className="header__container h-[165px] flex md:items-center md:flex-row md:justify-between sm:flex-col sm:justify-between w-full mt-[31px]">
        <NavPannel />
      </div>
    </>
  );
};


