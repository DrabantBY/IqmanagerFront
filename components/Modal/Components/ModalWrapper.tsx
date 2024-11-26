interface Props {
  children: React.ReactNode;
  styles?: string;
  shouldBeWide?: boolean;
  shouldBeFullWidth?: boolean;
  extraYPadding?: boolean;
}

const ModalWrapper = (props: Props) => {
  return (
    <div
      className={`flex py-8 w-full ${
        props.shouldBeFullWidth
          ? "max-w-full sm:px-4 md:px-12"
          : !props.shouldBeWide
          ? "max-w-md md:max-w-sm"
          : "max-w-lg"
      } ${
        props.extraYPadding ? "py-16" : ""
      } flex-col justify-start items-center ${props.styles}`}
    >
      {props.children}
    </div>
  );
};

export default ModalWrapper;
