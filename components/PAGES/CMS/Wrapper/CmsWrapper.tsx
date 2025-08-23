import dynamic from 'next/dynamic';
import { styled, useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import MuiAppBar, { AppBarProps as MuiAppBarProps } from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import CmsDrawer from './CmsDrawer';
import { useDispatch, useSelector } from 'react-redux';
import { AppState } from '../../../../store/store';
import { closeDrawer, openDrawer } from '../../../../store/CMS/cmsSlice';
import DrawerHeader from './DrawerHeader';
import { CmsSectionsEnum } from '../../../../store/CMS/cmsSectionsEnum';
import { AvatarDropdown } from '../../../Layout/AvatarDropdown/AvatarDropdown';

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
// const BannersSection = dynamic(
//   () => import('../Sections/BannersSection/BannersSection'),
// );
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

import { PopularAdminSection, BannerAdminSection } from '@admin/components';

const Sections = {
  [CmsSectionsEnum.CATEGORIES]: <CMSCategoriesContainer />,
  [CmsSectionsEnum.TEMPLATES]: <TemplatesSection />,
  [CmsSectionsEnum.REQUESTS]: <RequestsSection />,
  [CmsSectionsEnum.CONTRACTS]: <ContractsSection />,
  [CmsSectionsEnum.USERS_LIST]: <UsersSection />,
  [CmsSectionsEnum.PROMOS]: <PromoSection />,
  // [CmsSectionsEnum.BANNERS]: <BannersSection />,
  [CmsSectionsEnum.BANNERS]: <BannerAdminSection />,
  [CmsSectionsEnum.CLIENT_PAYMENTS]: <ClientPaymentsSection />,
  [CmsSectionsEnum.PAYMENTS_TO_PERFORMERS]: <PerformerPaymentsSection />,
  [CmsSectionsEnum.ORDERS]: <OrdersSection />,
  [CmsSectionsEnum.RIGHTS_MANAGEMENT]: <AdminRulesSection />,
  [CmsSectionsEnum.MODERATION]: <ModerationSection />,
  [CmsSectionsEnum.REGIONS]: <RegionsSection />,
  [CmsSectionsEnum.POSTS_SEO]: <SEOSection />,
  [CmsSectionsEnum.SURVEYS]: <ServeysSection />,
  [CmsSectionsEnum.POPULAR]: <PopularAdminSection />,
};

const CmsWrapper = () => {
  const theme = useTheme();
  const { currentSection, drawerOpen } = useSelector(
    (state: AppState) => state.CMS,
  );

  const dispatch = useDispatch();

  const toggleDrawer = () => {
    if (drawerOpen) {
      dispatch(closeDrawer());
    } else {
      dispatch(openDrawer());
    }
  };

  return (
    <Box sx={{ display: 'flex', width: '100%' }}>
      <CssBaseline />
      <AppBar position="fixed" open={drawerOpen}>
        <Toolbar color="white" sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              aria-label="open drawer"
              onClick={toggleDrawer}
              color="inherit"
              edge="start"
              sx={{ mr: 2, display: drawerOpen ? 'none' : 'initial' }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div">
              {currentSection}
            </Typography>
          </Box>
          <AvatarDropdown />
        </Toolbar>
      </AppBar>
      <CmsDrawer theme={theme} drawerWidth={drawerWidth} />

      <Main open={drawerOpen} style={{ height: '100%', width: '100%' }}>
        <DrawerHeader />
        {currentSection ? Sections[currentSection] : null}
      </Main>
    </Box>
  );
};

export default CmsWrapper;

const drawerWidth = 240;

const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })<{
  open?: boolean;
}>(({ theme, open }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  transition: theme.transitions.create('margin', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  marginLeft: `-${drawerWidth}px`,
  ...(open && {
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    marginLeft: 0,
  }),
}));

interface AppBarProps extends MuiAppBarProps {
  open?: boolean;
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})<AppBarProps>(({ theme, open }) => ({
  backgroundColor: '#353535',
  transition: theme.transitions.create(['margin', 'width'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(['margin', 'width'], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));
