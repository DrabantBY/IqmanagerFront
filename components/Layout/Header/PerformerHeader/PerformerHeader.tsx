import React from "react";
import { useSelector } from "react-redux";
import { AppState } from "../../../../store/store";
import PerformerHeaderLeftLinks from "./Sections/PerformerHeaderLeftLinks";

const PerformerHeader = () => {
  const perfHeader = useSelector((state: AppState) => state.performerHeader);

  return (
    <header
      // overflow-hidden
      className={`bg-white  border-b flex justify-center items-center h-16 w-full font-inter `}
    >
      <div className="flex items-center justify-between w-screen h-full mx-3 md:mx-6 lg:mx-10 sm:max-w-8xl">
        <PerformerHeaderLeftLinks />
        <div className="h-full w-32">{JSON.stringify(perfHeader)}</div>
      </div>
    </header>
  );
};

export default PerformerHeader;
