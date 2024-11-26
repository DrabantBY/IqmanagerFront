interface Props {
  borderColor?: string;
  heightPx?: number;
}

export const LoaderSmall = ({
  borderColor = "border-slate-300",
  heightPx = 64,
}: Props) => {
  return (
    <div
      style={{
        height: `${heightPx}px`
      }}
      className={`flex w-full items-center justify-center  inset-0 z-10`}
    >
      <div
        className={`animate-spin text-white rounded-full border-[8px] ${borderColor} border-t-transparent h-16 w-16`}
      ></div>
    </div>
  );
};
