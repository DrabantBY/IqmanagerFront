import React, { useEffect } from "react";
import Drawer from "@mui/material/Drawer";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import {
  closeDrawer,
  openDrawer,
  setCurrentCMSSection,
} from "../../../../store/CMS/cmsSlice";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import { CmsSectionsEnum } from "../../../../store/CMS/cmsSectionsEnum";
import { IconButton, ListItemButton, Theme } from "@mui/material";
import DrawerHeader from "./DrawerHeader";
import { AppState } from "../../../../store/store";

interface Props {
  drawerWidth: number;
  theme: Theme;
}
const CmsDrawer = ({ drawerWidth, theme }: Props) => {
  // const theme = useTheme();

  const dispatch = useDispatch();
  const router = useRouter();
  const cmsState = useSelector((state: AppState) => state.CMS);
  const open = cmsState.drawerOpen;
  const handleDrawerClose = () => {
    dispatch(closeDrawer());
  };
  useEffect(() => {
    dispatch(setCurrentCMSSection({ section: CmsSectionsEnum.CATEGORIES }));
  }, [dispatch]);
  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
      variant="persistent"
      anchor="left"
      open={open}
    >
      <DrawerHeader>
        <IconButton onClick={handleDrawerClose}>
          {theme.direction === "ltr" ? (
            <ChevronLeftIcon />
          ) : (
            <ChevronRightIcon />
          )}
        </IconButton>
      </DrawerHeader>
      <Divider />
      <List>
        {Object.values(CmsSectionsEnum).map(
          (section: CmsSectionsEnum, index) => (
            <ListItemButton
              selected={cmsState.currentSection === section}
              key={section}
              onClick={() => {
                dispatch(setCurrentCMSSection({ section: section }));
              }}
            >
              <ListItemText primary={section} />
            </ListItemButton>
          )
        )}
      </List>
      <Divider />
      <List>
        <ListItem
          onClick={() => {
            router.push("/");
          }}
          style={{ background: "#0f0f0f", color: "#fff" }}
          button
        >
          <ListItemText primary={"Главная"} />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default CmsDrawer;
