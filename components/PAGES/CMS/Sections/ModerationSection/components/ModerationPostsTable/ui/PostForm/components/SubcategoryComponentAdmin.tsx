import React from "react";
import { Checkbox } from "@mui/material";
import { useField } from "formik";
import { Subcategory } from "../../../../../../../../../NewPostForm/model/types/post";

type Props = {
  subcategories: Subcategory[][];
  disable?: boolean;
  name: string;
};

const SubcategoryComponentAdmin = ({ subcategories, disable, name }: Props) => {
  const [field, , helpers] = useField<number[]>(name);

  const handleCheckboxChange = (subcategoryId: number) => {
    const updatedValue = field.value.includes(subcategoryId)
      ? field.value.filter((id) => id !== subcategoryId)
      : [...field.value, subcategoryId];

    helpers.setValue(updatedValue);
  };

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
              <div key={subcategory.id} className="flex items-center gap-2">
                <span className="whitespace-nowrap">{subcategory.name}</span>
                {isLast ? (
                  <Checkbox
                    checked={field.value.includes(subcategory.id)}
                    onChange={() => handleCheckboxChange(subcategory.id)}
                    disabled={disable}
                    color="primary"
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

export default SubcategoryComponentAdmin;
