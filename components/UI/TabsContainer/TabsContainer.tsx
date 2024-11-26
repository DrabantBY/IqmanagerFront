import { ChevronDownIcon } from "@heroicons/react/outline";
import React, { useState } from "react";

const TabsContainer = ({
  panels,
}: {
  panels: { title: string; component: JSX.Element }[];
}) => {
  const [selectedPanel, setSelectedPanel] = useState<string>(() => {
    return panels[0].title;
  });
  return (
    <div className="w-full h-auto space-y-8 ">
      {/* TABS */}
      <div className="">
        <div className="w-full hidden md:flex h-auto min-h-[48px] space-x-6">
          {panels.map((tab) => {
            const selected = tab.title === selectedPanel;
            return (
              <div
                onClick={() => setSelectedPanel(tab.title)}
                className={`h-full text-sm py-2 cursor-pointer ${
                  selected
                    ? "text-orange-600 border-b-orange-400"
                    : "border-transparent text-slate-500/80 hover:text-black"
                }  border-b-[3px] transition-all
            `}
                key={`tab-${tab.title}`}
              >
                {tab.title}
              </div>
            );
          })}
        </div>
        <div className="md:hidden mx-auto w-full relative">
          <select className="flex w-full text-sm  btn-secondary sm:h-full px-2 appearance-none">
            {panels.map((tab) => {
              const selected = tab.title === selectedPanel;
              return (
                <option
                  onClick={() => setSelectedPanel(tab.title)}
                  className={`h-full text-sm flex items-center justify-center w-full py-2 cursor-pointer ${
                    selected
                      ? "text-orange-600 border-b-orange-400"
                      : "border-transparent text-slate-500/80 hover:text-black"
                  }  border-b-[3px] transition-all
            `}
                  key={`tab-${tab.title}`}
                >
                  {tab.title}
                </option>
              );
            })}
          </select>
          <ChevronDownIcon className="absolute text-blue-500 h-5 w-5 top-1/2 right-3 -translate-y-1/2" />
        </div>
      </div>

      {/* PANELS */}
      <div className="w-full h-auto">
        {panels.find((item) => item.title === selectedPanel).component}
      </div>
    </div>
  );
};

export default TabsContainer;
