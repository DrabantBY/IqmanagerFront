'use client';
import { ChevronDownIcon } from '@heroicons/react/outline';
import clsx from 'clsx';
import { JSX, useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import useEmblaCarousel from 'embla-carousel-react';


export interface Panel {
  title: string;
  component: JSX.Element;
  query: string;
}

interface TabsContainerProps {
  panels: Panel[];
  isSelect?: boolean;
}

const TabsContainer = ({ panels, isSelect = false }: TabsContainerProps) => {
  const { query: queryParams, push } = useRouter();
  const [selectedPanel, setSelectedPanel] = useState<Panel>(
    panels.find(({ query }) => queryParams.section === query) || panels[0],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    dragFree: false,
    watchDrag: false
  });
  

  useEffect(() => {
    setSelectedPanel(
      panels.find(({ query }) => queryParams.section === query) || panels[0],
    );
  }, [queryParams.section, panels]);

  useEffect(() => {
    const index = panels.findIndex((p) => p.title === selectedPanel.title);
    emblaApi?.scrollTo(index);
  }, [selectedPanel, emblaApi, panels]);

  const onTabClick = (panel: Panel) => {
    setSelectedPanel(panel);
    const slug = Array.isArray(queryParams.slug) ? [...queryParams.slug] : null;

    if (!slug) {
      push(`?section=${panel.query}`, undefined, { scroll: false });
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
                selected
                  ? 'bg-iqGradientColor'
                  : 'bg-white group cursor-pointer hover:bg-iqGradientColor transition-colors duration-200',
                'flex justify-center items-center rounded-iqL h-10 p-2 boldText transition-colors duration-200',
              )}
            >
              <span
                className={clsx(
                  selected
                    ? 'text-white'
                    : 'textGradient group-hover:text-white transition-colors duration-200',
                )}
              >
                {panel.title}
              </span>
            </div>
          );
        })}
      </div>

      {/* SELECT */}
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
            {panels.map((panel) => (
              <option key={`tab-${panel.title}`}>{panel.title}</option>
            ))}
          </select>
          <ChevronDownIcon className="absolute text-blue-500 h-5 w-5 top-1/2 right-3 -translate-y-1/2" />
        </div>
      )}

      {/* PANELS */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {panels.map((panel) => (
            <div key={panel.title} className="min-w-full">
              {panel.component}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TabsContainer;
