import { ExpandLess, ExpandMore } from "@mui/icons-material";
import {
  Collapse,
  List,
  ListItemButton,
  ListItemText,
  ListSubheader,
} from "@mui/material";
import React, { Fragment, useEffect, useState } from "react";
import { CollapsibleCategory } from "../CMSCategoriesContainer";

const CategoriesTree = ({
  data,
  namesById,
  selectCatId,
  selectedId,
}: {
  data: CollapsibleCategory;
  namesById: { [id: number]: string };
  selectCatId: (id: number) => void;
  selectedId: number;
}) => {
  const [collapseAll, setCollapseAll] = useState(false);
  const toggleCollapse = () => {
    setCollapseAll(!collapseAll);
  };

  useEffect(() => {
    if (collapseAll) {
      setCollapseAll(false);
    }
  }, [collapseAll]);

  return (
    <div className="w-full min-w-[280px] max-w-[300px] h-full shrink-0 mr-6  text-center">
      <button className="btn-secondary w-full mb-4" onClick={toggleCollapse}>
        Свернуть все
      </button>
      <List
        sx={{ width: "100%", maxWidth: 420, bgcolor: "background.paper" }}
        component="nav"
        aria-labelledby="nested-list-subheader"
        subheader={
          <ListSubheader component="div" id="nested-list-subheader">
            Категории
          </ListSubheader>
        }
      >
        <CollapseList
          selectCatId={selectCatId}
          selectedId={selectedId}
          collapseAll={collapseAll}
          namesById={namesById}
          currentId={0}
          data={data}
        />
      </List>
    </div>
  );
};

export default CategoriesTree;

const CollapseList = ({
  currentId,
  data,
  namesById,
  collapseAll,
  selectCatId,
  selectedId,
}: {
  currentId: number;
  data: CollapsibleCategory;
  namesById: { [id: number]: string };
  collapseAll: boolean;
  selectCatId: (id: number) => void;
  selectedId: number;
}) => {
  const currentItems = data[currentId] ? Object.keys(data[currentId]) : null;

  return (
    <>
      {currentItems &&
        currentItems.map((item) => {
          const id = parseInt(item);
          return (
            <Fragment key={`collapse-cat-${item}`}>
              <CollapseItem
                selectedId={selectedId}
                selectCatId={selectCatId}
                collapseAll={collapseAll}
                namesById={namesById}
                data={data[currentId]}
                id={id}
              />
            </Fragment>
          );
        })}
    </>
  );
};

const CollapseItem = ({
  data,
  id,
  namesById,
  collapseAll,
  selectCatId,
  selectedId,
}: {
  data: CollapsibleCategory;
  id: number;
  namesById: { [id: number]: string };
  collapseAll: boolean;
  selectCatId: (id: number) => void;
  selectedId: number;
}) => {
  const currentChildrenIds = data && data[id] ? Object.keys(data[id]) : null;
  const [open, setOpen] = React.useState(false);
  const handleClick = () => {
    selectCatId(id);
    setOpen(!open);
  };

  useEffect(() => {
    if (collapseAll) {
      setOpen(false);
    }
  }, [collapseAll]);

  const hasChildren = (() => {
    if (!currentChildrenIds) {
      return false;
    }
    return currentChildrenIds.length > 0;
  })();
  const text = `${namesById[id]}`;
  const selectedStyle = {
    background: "#2c2cd1",
    color: "white",
  };
  if (!hasChildren) {
    return (
      <>
        <ListItemButton
          onClick={handleClick}
          style={selectedId === id ? selectedStyle : {}}
        >
          <ListItemText primary={text} />
        </ListItemButton>
      </>
    );
  }
  const childrenList = hasChildren && data[id] ? Object.keys(data[id]) : null;
  return (
    <>
      <ListItemButton
        onClick={handleClick}
        style={selectedId === id ? selectedStyle : {}}
      >
        <ListItemText primary={text} />
        {open ? <ExpandLess /> : <ExpandMore />}
      </ListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        {childrenList &&
          childrenList.map((childId) => {
            return (
              <>
                <CollapseItem
                  selectCatId={selectCatId}
                  collapseAll={collapseAll}
                  namesById={namesById}
                  key={`colalpse-${childId}`}
                  id={parseInt(childId)}
                  data={data[id]}
                  selectedId={selectedId}
                />
              </>
            );
          })}
      </Collapse>
    </>
  );
};
