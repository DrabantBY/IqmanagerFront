import { BannersSection } from './Components/BannersSection/BannersSection';
import { HowItWorksSection } from './Components/HowItWorksSection/HowItWorksSection';
import { TemplatesSection } from './Components/TemplatesSection/TemplatesSection';
import { PopularCategoriesSection } from './Components/PopularCategoriesSection/PopularCategoriesSection ';
import { PopularStarsSection } from './Components/PopularStarsSection/PopularStarsSection';
import { CLIENTS } from '../../../consts/clients';
import { LogosGrid } from '../../UI/LogosGrid/LogosGrid';

const TabletPlusContents = () => {
  return (
    <>
      <BannersSection />
      <TemplatesSection />
      <PopularCategoriesSection />
      <PopularStarsSection />
      <HowItWorksSection />
      <LogosGrid title="Наши клиенты" data={CLIENTS} cardsAmount={12} />
    </>
  );
};

export default TabletPlusContents;
