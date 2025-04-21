import clsx from 'clsx';
import React from 'react';

export interface ITableEntry {
  title: string; // each entry only has one title and 1+ values
  values: string[];
}
export const FancyTable = ({
  tableHeader = null,
  data,
  compact = false,
  noBold = false,
  disablePaddingX = false,
  disableBorderlines = false,
  rowTitleStyle = 'SEMIBOLD',
  tableTextSize = 'text-sm',
  tableStyle = '',
}: {
  data: ITableEntry[];
  compact?: boolean;
  noBold?: boolean;
  disablePaddingX?: boolean;
  rowTitleStyle?: 'SEMIBOLD' | 'DIM';
  tableTextSize?: 'text-sm' | 'text-xs';
  tableHeader?: string;
  tableStyle?: string;
  disableBorderlines?: boolean;
}) => {
  return (
    <div id="FANCY_TABLE" className={`${tableStyle} bg-white`}>
      {tableHeader && (
        <h4
          className={clsx('text-base mb-2 font-medium', {
            'py-2': compact,
            'py-4': !compact,
            'px-4': !disablePaddingX,
          })}
        >
          {tableHeader}
        </h4>
      )}
      {data.map((item, index) => (
        <div
          className={clsx(
            {
              'py-2': compact,
              'py-4': !compact,
              'px-4': !disablePaddingX,
              'hover:border-transparent border-slate-100 border-t first-of-type:border-t-0':
                !disableBorderlines,
            },
            `${tableTextSize} justify-between transition-colors grid gap-1 grid-cols-2 w-full`,
          )}
          key={`table-item-${item.title}-${index}`}
        >
          <div
            className={clsx(
              {
                'font-bold': rowTitleStyle === 'SEMIBOLD',
                'font-medium': rowTitleStyle !== 'SEMIBOLD',
              },
              'text-left textGradient text-base',
            )}
          >
            {item.title}
          </div>
          <div className="h-full flex flex-col space-y-2 text-right">
            {item.values.map((val) => (
              <div
                className={clsx(
                  {
                    'font-medium': noBold,
                    'font-bold': !noBold,
                  },
                  'text-iqPurple',
                )}
                key={`item-${item.title}-val-${val}`}
              >
                {val}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FancyTable;
