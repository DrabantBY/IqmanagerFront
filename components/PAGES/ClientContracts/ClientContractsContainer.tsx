import TabsContainer, { Panel } from '../../UI/TabsContainer/TabsContainer';
import RentContract from './RentContract/RentContract';
import { PublicOffer } from '@contracts/components';

const ClientContractsContainer = (props: { markdownRent: string }) => {
  const panels: Panel[] = [
    {
      title: 'Агентский договор',
      component: <PublicOffer />,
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
