import LoaderAbsolute from '../Loaders/LoaderAbsolute';

interface Props {
  children: React.ReactNode;
  heightAspect?: number;
  widthAspect?: number;
  loading?: boolean;
  style?: string;
  id?: string;
}

// Crops image with a certain aspect ratio
const AspectImage = ({
  children, // NextJS Image
  heightAspect = 1, // default aspect is 1:1 - square
  widthAspect = 1,
  loading = false,
  style = '',
  id,
}: Props) => {
  return (
    <div id={id} className={`aspectRatioSizer shrink-0 w-full h-auto ${style}`}>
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
