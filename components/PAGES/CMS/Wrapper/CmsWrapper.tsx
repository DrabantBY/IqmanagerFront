import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import {
  PopularAdminSection,
  BannerAdminSection,
  FeedbackAdminSection,
} from '@admin/components';

import dynamic from 'next/dynamic';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';

import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

import { AppState, useAppDispatch } from 'store/store';
import { CmsSectionsEnum } from 'store/CMS/cmsSectionsEnum';
import { setCurrentCMSSection } from 'store/CMS/cmsSlice';
import { AdminRoles } from 'store/HeaderData/headerSlice';

import { mapRoleToAdminSections } from './utils/mapAdminRole';

// Dynamic imports for CMS sections
const RequestsSection = dynamic(
  () => import('../Sections/RequestsSection/RequestsSection'),
);
const ContractsSection = dynamic(
  () => import('../Sections/ContractsSection/ContractsSection'),
);
const UsersSection = dynamic(
  () => import('../Sections/UsersSection/UsersSection'),
);
const PromoSection = dynamic(
  () => import('../Sections/PromoSection/PromoSection'),
);
const CMSCategoriesContainer = dynamic(
  () => import('../Sections/CategoriesSection/ui/CMSCategoriesContainer'),
);

const TemplatesSection = dynamic(
  () => import('../Sections/TemplatesSection/TemplatesSection'),
);
const ClientPaymentsSection = dynamic(
  () => import('../Sections/ClientPaymentsSection/ClientPaymentsSection'),
);
const PerformerPaymentsSection = dynamic(
  () =>
    import('../Sections/PerformersPaymentsSection/PerformerPaymentsSection'),
);
const OrdersSection = dynamic(
  () => import('../Sections/OrdersSection/OrdersSection'),
);
const AdminRulesSection = dynamic(
  () => import('../Sections/AdminRulesSection/AdminRulesSection'),
);
const ModerationSection = dynamic(
  () => import('../Sections/ModerationSection/ModerationSection'),
);
const RegionsSection = dynamic(
  () => import('../Sections/RegionsSection/RegionsSection'),
);
const SEOSection = dynamic(() => import('../Sections/SEOSection/SEOSection'));

const ServeysSection = dynamic(
  () => import('../Sections/ServeysSection/SurveysSection'),
);

const Sections = {
  [CmsSectionsEnum.CATEGORIES]: <CMSCategoriesContainer />,
  [CmsSectionsEnum.TEMPLATES]: <TemplatesSection />,
  [CmsSectionsEnum.POPULAR]: <PopularAdminSection />,
  [CmsSectionsEnum.BANNERS]: <BannerAdminSection />,
  [CmsSectionsEnum.FEEDBACK]: <FeedbackAdminSection />,
  [CmsSectionsEnum.MODERATION]: <ModerationSection />,
  [CmsSectionsEnum.REQUESTS]: <RequestsSection />,
  [CmsSectionsEnum.CONTRACTS]: <ContractsSection />,
  [CmsSectionsEnum.USERS_LIST]: <UsersSection />,
  [CmsSectionsEnum.PROMOS]: <PromoSection />,
  [CmsSectionsEnum.CLIENT_PAYMENTS]: <ClientPaymentsSection />,
  [CmsSectionsEnum.PAYMENTS_TO_PERFORMERS]: <PerformerPaymentsSection />,
  [CmsSectionsEnum.ORDERS]: <OrdersSection />,
  [CmsSectionsEnum.RIGHTS_MANAGEMENT]: <AdminRulesSection />,
  [CmsSectionsEnum.REGIONS]: <RegionsSection />,
  [CmsSectionsEnum.POSTS_SEO]: <SEOSection />,
  [CmsSectionsEnum.SURVEYS]: <ServeysSection />,
};

export const CmsWrapper = () => {
  const adminRoles = useSelector((state: AppState) => state.header.data.role);

  const availableSections = mapRoleToAdminSections(adminRoles as AdminRoles[]);

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setCurrentCMSSection({ section: availableSections[0] ?? null }));
  }, [availableSections]);

  const [open, setOpen] = useState(false);

  const currentSection = useSelector(
    (state: AppState) => state.CMS.currentSection,
  );

  return (
    <>
      <CssBaseline />
      <AppBar color="default" position="static">
        <Toolbar variant="dense">
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
            onClick={() => {
              setOpen(true);
            }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="h2">
            {currentSection}
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        open={open}
        onClose={() => {
          setOpen(false);
        }}
      >
        <List sx={{ px: 2 }}>
          <ListItemButton divider component="a" href="/" dense>
            Вернуться на главную
          </ListItemButton>

          {availableSections.map((section) => (
            <ListItemButton
              divider
              dense
              key={section}
              selected={currentSection === section}
              onClick={() => {
                dispatch(setCurrentCMSSection({ section }));
                setOpen(false);
              }}
            >
              {section}
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Container maxWidth="xl" sx={{ mx: 'auto' }}>
        {currentSection ? Sections[currentSection] : null}
      </Container>
    </>
  );
};
