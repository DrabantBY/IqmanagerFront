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
const BannersSection = dynamic(
  () => import('../Sections/BannersSection/BannersSection'),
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

const CmsWrapper = () => {
  const theme = useTheme();
  const cmsCurrentSection = useSelector(
    (state: AppState) => state.CMS.currentSection,
  );
  const open = useSelector((state: AppState) => state.CMS.drawerOpen);

  const dispatch = useDispatch();

  const toggleDrawer = () => {
    if (open) {
      dispatch(closeDrawer());
    } else {
      dispatch(openDrawer());
    }
  };

  const currentSection = (() => {
    switch (cmsCurrentSection) {
      case CmsSectionsEnum.CATEGORIES:
        return <CMSCategoriesContainer />;
      case CmsSectionsEnum.TEMPLATES:
        return <TemplatesSection />;
      case CmsSectionsEnum.REQUESTS:
        return <RequestsSection />;
      case CmsSectionsEnum.CONTRACTS:
        return <ContractsSection />;
      case CmsSectionsEnum.USERS_LIST:
        return <UsersSection />;
      case CmsSectionsEnum.PROMOS:
        return <PromoSection />;
      case CmsSectionsEnum.BANNERS:
        return <BannersSection />;
      case CmsSectionsEnum.CLIENT_PAYMENTS:
        return <ClientPaymentsSection />;
      case CmsSectionsEnum.PAYMENTS_TO_PERFORMERS:
        return <PerformerPaymentsSection />;
      case CmsSectionsEnum.ORDERS:
        return <OrdersSection />;
      case CmsSectionsEnum.RIGHTS_MANAGEMENT:
        return <AdminRulesSection />;
      case CmsSectionsEnum.MODERATION:
        return <ModerationSection />;
      case CmsSectionsEnum.REGIONS:
        return <RegionsSection />;
      case CmsSectionsEnum.POSTS_SEO:
        return <SEOSection />;
      case CmsSectionsEnum.SURVEYS:
        return <ServeysSection />;
      default:
        return <></>;
    }
  })();

  return (
    <Box sx={{ display: 'flex', width: '100%' }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar color="white" sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              aria-label="open drawer"
              onClick={toggleDrawer}
              color="inherit"
              edge="start"
              sx={{ mr: 2, ...(open && { display: 'none' }) }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap component="div">
              {cmsCurrentSection}
            </Typography>
          </Box>
          <AvatarDropdown />
        </Toolbar>
      </AppBar>
      <CmsDrawer theme={theme} drawerWidth={drawerWidth} />

      <Main open={open} style={{ height: '100%', width: '100%' }}>
        <DrawerHeader />
        {currentSection}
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
