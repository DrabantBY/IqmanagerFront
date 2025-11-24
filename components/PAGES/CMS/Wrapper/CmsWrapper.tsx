import dynamic from 'next/dynamic';
import { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';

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

import { CmsSectionsEnum } from 'store/CMS/cmsSectionsEnum';

import { transformToPermissions } from '@admin/utils';

import { selectUserRole } from '@common/redux';

const LazyPostPage = dynamic(
  () =>
    import('@admin/components/PostAdminPage').then(
      ({ PostAdminPage }) => PostAdminPage,
    ),
  { ssr: false },
);

const LazyCategoryPage = dynamic(
  () =>
    import('@admin/components/CategoryAdminPage').then(
      ({ CategoryAdminPage }) => CategoryAdminPage,
    ),
  { ssr: false },
);

const LazyFeedbackPage = dynamic(
  () =>
    import('@admin/components/FeedbackAdminPage').then(
      ({ FeedbackAdminPage }) => FeedbackAdminPage,
    ),
  { ssr: false },
);

const LazyBannerPage = dynamic(
  () =>
    import('@admin/components/BannerAdminPage').then(
      ({ BannerAdminPage }) => BannerAdminPage,
    ),
  { ssr: false },
);

const LazyPopularPage = dynamic(
  () =>
    import('@admin/components/PopularAdminPage').then(
      ({ PopularAdminPage }) => PopularAdminPage,
    ),
  { ssr: false },
);

const LazyProjectsPage = dynamic(
  () =>
    import('@admin/components/ProjectAdminPage').then(
      ({ ProjectAdminPage }) => ProjectAdminPage,
    ),
  { ssr: false },
);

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

const RegionsSection = dynamic(
  () => import('../Sections/RegionsSection/RegionsSection'),
);
const SEOSection = dynamic(() => import('../Sections/SEOSection/SEOSection'));

const ServeysSection = dynamic(
  () => import('../Sections/ServeysSection/SurveysSection'),
);

const Sections = {
  [CmsSectionsEnum.PROJECTS]: <LazyProjectsPage />,
  [CmsSectionsEnum.POSTS]: <LazyPostPage />,
  [CmsSectionsEnum.CATEGORIES]: <LazyCategoryPage />,
  [CmsSectionsEnum.POPULAR]: <LazyPopularPage />,
  [CmsSectionsEnum.BANNERS]: <LazyBannerPage />,
  [CmsSectionsEnum.FEEDBACK]: <LazyFeedbackPage />,
  [CmsSectionsEnum.TEMPLATES]: <TemplatesSection />,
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
  const role = useSelector(selectUserRole);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const sectionList = transformToPermissions(role);
  const activeSection = sectionList[index];

  const closeDrawer = useCallback(() => {
    setOpen(false);
  }, []);

  const openDrawer = useCallback(() => {
    setOpen(true);
  }, []);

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
            onClick={openDrawer}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="h2">
            {activeSection}
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer open={open} onClose={closeDrawer}>
        <List sx={{ px: 2 }}>
          <ListItemButton divider component="a" href="/" dense>
            Вернуться на главную
          </ListItemButton>

          {sectionList.map((section, index) => (
            <ListItemButton
              divider
              dense
              key={index}
              selected={activeSection === section}
              onClick={() => {
                setIndex(index);
                closeDrawer();
              }}
            >
              {section}
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Container maxWidth={false} sx={{ mx: 'auto' }}>
        {Sections[activeSection]}
      </Container>
    </>
  );
};
