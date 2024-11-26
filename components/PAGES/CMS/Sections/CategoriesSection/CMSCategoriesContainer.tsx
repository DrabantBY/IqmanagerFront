import React, { useState } from "react";
import { useGetAllCategoriesQuery } from "../../../../../store/api/cmsApi";
import { Category } from "../../../../../store/Categories/categoriesSlice";
import { LocalesEnum } from "../../../../Modal/LanguageAndLocation/LanguageSelection";
import CategoriesTree from "./CategoriesTree/CategoriesTree";

const CMSCategoriesContainer = () => {
  const { data, isLoading, isError } = useGetAllCategoriesQuery({
    lg: LocalesEnum.ru,
  });
  const [selectedId, setSelectedId] = useState(0);
  const selectCatId = (id: number) => {
    setSelectedId(id);
  };

  if (isError || !data) {
    return;
  }
  const { namesByIds, nestedCategories } = formatCategories(data);

  return (
    <div className="flex w-full justify-between">
      <CategoriesTree
        selectedId={selectedId}
        selectCatId={selectCatId}
        namesById={namesByIds}
        data={nestedCategories}
      />
      <div className="w-full bg-slate-200">
        {namesByIds[selectedId]} {selectedId}
      </div>
    </div>
  );
};

export default CMSCategoriesContainer;

export type CollapsibleCategory = {
  [parentId: number]: CollapsibleCategory;
};

const formatCategories = (data: Category[]) => {
  if (!data) {
    return;
  }
  const copy = [...data].sort((a, b) => b.id - a.id);

  const namesByIds: {
    [id: number]: string;
  } = {};

  const nestedCategories: CollapsibleCategory = {};
  for (let i = 0; i < copy.length; i++) {
    const id = copy[i].id;
    const parentId = copy[i].idParent;
    if (nestedCategories[parentId]) {
      if (nestedCategories[id]) {
        nestedCategories[parentId] = {
          ...nestedCategories[parentId],
          [id]: nestedCategories[id],
        };
        delete nestedCategories[id];
        continue;
      }
      nestedCategories[parentId] = { ...nestedCategories[parentId], [id]: {} };
      continue;
    }
    if (nestedCategories[id]) {
      nestedCategories[parentId] = { [id]: nestedCategories[id] };
      delete nestedCategories[id];
      continue;
    }
    if (!nestedCategories[id]) {
      nestedCategories[parentId] = { [id]: {} };
    }
  }

  for (let i = 0; i < copy.length; i++) {
    const currentId = copy[i].id;
    if (namesByIds[currentId]) {
      continue;
    }
    namesByIds[currentId] = copy[i].categoryNames;
  }

  return { namesByIds, nestedCategories };
};
