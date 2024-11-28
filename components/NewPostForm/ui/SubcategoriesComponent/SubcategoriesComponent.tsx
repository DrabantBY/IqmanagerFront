import React, { ChangeEvent } from "react";
import { Input } from "../../../UI/Input/Input";
import { Subcategory } from "../../model/types/post";

type Props = {
  subcategories: Subcategory[][];
  onChangeSubCategory: (e: ChangeEvent<HTMLInputElement>) => void;
  selectedSubcategories: number[];
  disable?: boolean;
};

const SubcategoriesComponent = ({
  subcategories,
  onChangeSubCategory,
  selectedSubcategories,
  disable
}: Props) => {
  return (
    <div className="flex flex-col gap-0">
      {subcategories.map((subcategoryGroup, groupIndex) => (
        <div
          key={groupIndex}
          className="flex flex-wrap items-center gap-2 text-sm text-iqPurple"
        >
          <span className="mr-2">{groupIndex + 1}.</span>
          {subcategoryGroup.map((subcategory, index) => {
            const isLast = index === subcategoryGroup.length - 1;

            return (
              <div
                key={subcategory.id}
                className="flex items-center gap-2"
              >
                <span className="whitespace-nowrap">{subcategory.name}</span>
                {isLast ? (
                  <Input
                    name="subcategory"
                    value={subcategory.id}
                    type="checkbox"
                    onChange={onChangeSubCategory}
                    checked={selectedSubcategories.includes(subcategory.id)}
                    inputClassname="cursor-pointer h-full w-full"
                    formFieldClassname="flex justify-center items-center w-10 h-10 pt-2 m-0"
                    disabled={disable}
                  />
                ) : (
                  <span className="mx-1">→</span>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default SubcategoriesComponent;
