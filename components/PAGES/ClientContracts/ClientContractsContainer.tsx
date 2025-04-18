import TabsContainer, { Panel } from "../../UI/TabsContainer/TabsContainer";
import AgentContract from "./AgentContract/AgentContract";
import RentContract from "./RentContract/RentContract";


const ClientContractsContainer = (props: {
  markdownAgent: string;
  markdownRent: string;
}) => {
  const panels: Panel[] = [
    {
      title: 'Агентский договор',
      component: <AgentContract markdownAgent={props.markdownAgent} />,
      query: 'agent',
    },
    {
      title: 'Договор аренды',
      component: <RentContract markdownRent={props.markdownRent} />,
      query: 'rent',
    },
  ];

  return panels.length > 0 ? <TabsContainer panels={panels} /> : null;

};

export default ClientContractsContainer;
