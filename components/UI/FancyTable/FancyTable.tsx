import React from "react";

export interface ITableEntry {
  title: string;
  values: string[];
}
export const FancyTable = ({
  tableHeader = null,
  data,
  compact = false,
  noBold = false,
  disablePaddingX = false,
  disableBorderlines = false,
  rowTitleStyle = "SEMIBOLD",
  tableTextSize = "text-sm",
  tableStyle = "",
}: {
  data: ITableEntry[];
  compact?: boolean;
  noBold?: boolean;
  disablePaddingX?: boolean;
  rowTitleStyle?: "SEMIBOLD" | "DIM";
  tableTextSize?: "text-sm" | "text-xs";
  tableHeader?: string;
  tableStyle?: string;
  disableBorderlines?: boolean;
}) => {
  return (
    <div className={`${tableStyle}`}>
      {tableHeader && (
        <h4
          className={`text-base mb-2 font-medium ${compact ? "py-2" : "py-4"} ${
            disablePaddingX ? "" : "px-4"
          }`}
        >
          {tableHeader}
        </h4>
      )}
      {data.map((item) => (
        <div
          className={`${tableTextSize} ${compact ? "py-2" : "py-4"} ${
            disablePaddingX ? "" : "px-4"
          }  justify-between hover:bg-slate-50  transition-colors grid grid-cols-2 w-full ${
            disableBorderlines
              ? ""
              : "hover:border-transparent border-slate-100 border-t first-of-type:border-t-0"
          }   `}
          key={`table-item-${item.title}`}
        >
          <div
            className={`${
              rowTitleStyle === "SEMIBOLD"
                ? "font-medium text-black"
                : "text-slate-600 font-normal"
            } text-left`}
          >
            {item.title}
          </div>
          <div className="h-full flex flex-col space-y-2 text-right">
            {item.values.map((val) => (
              <div
                className={`${
                  noBold ? "font-normal" : "font-medium"
                } text-neutral-700`}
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
