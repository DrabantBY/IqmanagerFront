import * as React from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import MuiAppBar, { AppBarProps as MuiAppBarProps } from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import CmsDrawer from "./CmsDrawer";
import { useDispatch, useSelector } from "react-redux";
import { AppState } from "../../../../store/store";
import { closeDrawer, openDrawer } from "../../../../store/CMS/cmsSlice";
import DrawerHeader from "./DrawerHeader";
import { CmsSectionsEnum } from "../../../../store/CMS/cmsSectionsEnum";
import CategoriesContainer from "../Sections/CategoriesSection/CMSCategoriesContainer";
import CMSCategoriesContainer from "../Sections/CategoriesSection/CMSCategoriesContainer";

const CmsWrapper = () => {
  const theme = useTheme();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const open = cmsState.drawerOpen;
  const dispatch = useDispatch();
  const toggleDrawer = () => {
    if (open) {
      dispatch(closeDrawer());
    } else {
      dispatch(openDrawer());
    }
  };

  const currentSection = (() => {
    switch (cmsState.currentSection) {
      case CmsSectionsEnum.CATEGORIES:
        return <CMSCategoriesContainer />;
        break;

      default:
        return <></>;
    }
  })();
  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar color="white">
          <IconButton
            aria-label="open drawer"
            onClick={toggleDrawer}
            color="inherit"
            edge="start"
            sx={{ mr: 2, ...(open && { display: "none" }) }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            {cmsState.currentSection}
          </Typography>
        </Toolbar>
      </AppBar>
      <CmsDrawer theme={theme} drawerWidth={drawerWidth} />

      <Main open={open} style={{ height: "100%", width: "100%" }}>
        <DrawerHeader />
        {currentSection}
      </Main>
    </Box>
  );
};

export default CmsWrapper;

const drawerWidth = 240;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })<{
  open?: boolean;
}>(({ theme, open }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  transition: theme.transitions.create("margin", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  marginLeft: `-${drawerWidth}px`,
  ...(open && {
    transition: theme.transitions.create("margin", {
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
  shouldForwardProp: (prop) => prop !== "open",
})<AppBarProps>(({ theme, open }) => ({
  backgroundColor: "#353535",
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,

    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));
