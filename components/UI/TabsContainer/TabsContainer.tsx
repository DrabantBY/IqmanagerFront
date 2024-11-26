/* eslint-disable no-unsafe-optional-chaining */
import { ChevronDownIcon } from '@heroicons/react/outline';
import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import SwipeableViews from 'react-swipeable-views';

export type Panel = { title: string; component: JSX.Element; query: string };

interface TabsContainerProps {
  panels: Panel[];
  isSelect?: boolean;
}

const TabsContainer = (props: TabsContainerProps) => {
  const { panels, isSelect = false } = props;
  const { query: queryParams, push} = useRouter();

  const [selectedPanel, setSelectedPanel] = useState<Panel>(() => {
    return (
      panels.find(({ query }) => queryParams.section === query) || panels[0]
    );
  });

  useEffect(() => {
    setSelectedPanel(
      panels.find(({ query }) => queryParams.section === query) || panels[0],
    );
  }, [queryParams.section, panels]);

  const onTabClick = (panel: Panel) => {
    setSelectedPanel(panel);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    const slug = queryParams.slug ? [...queryParams?.slug] : null;
    if (!slug) {
      push(`?section=${panel.query}`, null, { scroll: false });
    } else {
      return;
    }
  };

  return (
    <div className="w-full flex flex-col gap-y-6">
      {/* TABS */}
      <div className="w-full flex gap-x-2 flex-wrap gap-y-2 shrink">
        {panels.map((panel) => {
          const selected = panel.title === selectedPanel.title;
          const widthPanel = `${100 / panels.length - 1}%`;
          return (
            <div
              key={panel.title}
              onClick={() => onTabClick(panel)}
              style={{ width: widthPanel, minWidth: 'max-content' }}
              className={clsx(
                {
                  'bg-iqGradientColor': selected,
                  'bg-white group cursor-pointer hover:bg-iqGradientColor transition-colors duration-200':
                    !selected,
                },
                'flex justify-center items-center rounded-iqL h-10 p-2 boldText transition-colors duration-200',
              )}
            >
              <span
                className={clsx({
                  'textGradient group-hover:text-white transition-colors duration-200':
                    !selected,
                  'text-white': selected,
                })}
              >
                {panel.title}
              </span>
            </div>
          );
        })}
      </div>
      {isSelect && (
        <div className="mx-auto w-full relative">
          <select
            className="flex w-full text-sm btn-secondary sm:h-full px-2 appearance-none"
            onChange={(e) =>
              onTabClick(
                panels.find(({ title }) => title === e.target.value) ||
                  panels[0],
              )
            }
          >
            {panels.map((panel) => {
              const selected = panel.title === selectedPanel.title;
              return (
                <option
                  className={clsx({
                    textGradient: selected,
                    'border-transparent text-slate-500/80 hover:text-black':
                      !selected,
                  })}
                  key={`tab-${panel.title}`}
                >
                  {panel.title}
                </option>
              );
            })}
          </select>
          <ChevronDownIcon className="absolute text-blue-500 h-5 w-5 top-1/2 right-3 -translate-y-1/2" />
        </div>
      )}

      {/* PANELS */}
      <SwipeableViews
        className="w-full h-full"
        index={panels.findIndex((panel) => panel.title === selectedPanel.title)}
        disabled
      >
        {panels.map((panel) => {
          return (
            <div className="w-full h-auto" key={panel.title}>
              {selectedPanel.component}
            </div>
          );
        })}
      </SwipeableViews>
    </div>
  );
};

export default TabsContainer;
