import Collapsible from "../Components/Collapsible";
import Column from "../Components/Column";
interface Props {
  title: string;
  partnerInstruction: string;
}
const ToPartner = (props: Props) => {
  const links = [
    { path: "/how-it-works-performer", title: props.partnerInstruction },
  ];

  return (
    <>
      <div className="block lg:hidden">
        <Collapsible title={props.title} links={links} />{" "}
      </div>
      <div className="hidden lg:block ">
        <Column title={props.title} links={links} />
      </div>
    </>
  );
};

export default ToPartner;
