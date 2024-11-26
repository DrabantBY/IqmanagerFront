import LoaderAbsolute from "../Loaders/LoaderAbsolute";

interface Props {
  children: React.ReactNode;
  heightAspect?: number;
  widthAspect?: number;
  loading?: boolean;
  style?: string;
}

const AspectImage = ({
  children,
  heightAspect = 1,
  widthAspect = 1,
  loading = false,
  style = "",
}: Props) => {
  return (
    <div className={`aspectRatioSizer shrink-0 w-full h-auto ${style}`}>
      {/* SVG IS NEEDED TO KEEP THE RATIO */}
      <svg viewBox={`0 0 ${widthAspect} ${heightAspect}`}></svg>
      <div className="relative w-full h-full">
        {!loading && <>{children}</>}
        {loading && <LoaderAbsolute size="md" />}
      </div>
    </div>
  );
};

export default AspectImage;
