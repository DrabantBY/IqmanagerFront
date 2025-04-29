import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

const ModalFooter = (props: Props) => {
  return (
    <div className="flex w-full flex-col items-center">{props.children}</div>
  );
};

export default ModalFooter;
