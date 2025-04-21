import clsx from 'clsx';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  styles?: string;
  shouldBeWide?: boolean;
  shouldBeFullWidth?: boolean;
  extraYPadding?: boolean;
  isCanGrow?: boolean;
  max?: boolean;
}

const ModalWrapper = (props: Props) => {
  return (
    <div
      data-id="MODALWRAPPER"
      className={clsx(
        {
          'max-w-full sm:px-4 md:px-12': props.shouldBeFullWidth,
          'md:px-[30px] xl:px-[66px] 2xl:px-[110px] sm:w-full sm:rounded-iqXS':
            !props.shouldBeWide && !props.max,
          'xl:w-4/6 md:w-full': props.shouldBeWide && !props.max,
          'py-16': props.extraYPadding,
          'flex-auto': props.isCanGrow,
          'w-full px-[30px]': props.max,
        },
        'flex-col flex w-full justify-start items-center',
        props.styles,
      )}
    >
      {props.children}
    </div>
  );
};

export default ModalWrapper;
