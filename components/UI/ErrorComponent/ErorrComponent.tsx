interface Props {
  children?: React.ReactNode;
}
export const ErorrComponent = ({ children }: Props) => {
  return (
    <div className="error text-left animate-fadein w-full h-auto my-1 text-sm text-red-700">
      {children}
    </div>
  );
};
