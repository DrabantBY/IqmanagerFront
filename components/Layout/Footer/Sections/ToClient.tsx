import Collapsible from "../Components/Collapsible";
import Column from "../Components/Column";
interface Props {
  title: string;
  clientInstruction: string;
  clientContractTemplate: string;
  paymentProcess: string;
}
const ToClient = (props: Props) => {
  const links = [
    { path: "/how-it-works/", title: props.clientInstruction },
    { path: "/contract-template/", title: props.clientContractTemplate },
    { path: "/payment-description/", title: props.paymentProcess },
  ];

  return (
    <>
      <div className="block lg:hidden">
        <Collapsible title={props.title} links={links} />
      </div>
      <div className="hidden lg:block ">
        <Column title={props.title} links={links} />
      </div>
    </>
  );
};

export default ToClient;
