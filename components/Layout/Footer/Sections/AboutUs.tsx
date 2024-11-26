import Collapsible from "../Components/Collapsible";
import Column from "../Components/Column";
type Link = {
  title: string;
  path: string;
};
interface Props {
  title: string;
  aboutUs: string;
  partners: string;
  clients: string;
  contacts: string;
  bankDetails: string;
  privacyPolicy: string;
  posters: string;
  ourEvents: string;
}

const AboutUs = (props: Props) => {
  const links: Link[] = [
    { path: "/project-history", title: props.aboutUs },
    { path: "/partners", title: props.partners },
    { path: "/clients", title: props.clients },
    { path: "/contacts", title: props.contacts },
    { path: "/requisites", title: props.bankDetails },
    { path: "/privacy-policy", title: props.privacyPolicy },
    { path: "/posters", title: props.posters },
    { path: "/our-events", title: props.ourEvents },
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

export default AboutUs;
