import React, { useEffect, useState } from 'react';
import { Checkbox } from '@mui/material';
import { useField } from 'formik';
import { useGetSubcategoriesQuery } from '../../../api/ModerationPostsTableApi';

interface Props {
  disable?: boolean;
  name: string;
  initialTemplateId?: number;
  initialSubcategories?: number[];
}

const SubcategoryComponentAdmin = ({
  disable,
  name,
  initialTemplateId,
  initialSubcategories = [],
}: Props) => {
  const [field, , helpers] = useField<number[]>(name);
  const [fieldTemplate] = useField('template');
  const templateId = fieldTemplate.value;

  const [savedInitialSubcategories, setSavedInitialSubcategories] =
    useState<number[]>(initialSubcategories);

  const { data: subcategories } = useGetSubcategoriesQuery(
    { id: templateId },
    { skip: !templateId },
  );

  useEffect(() => {
    if (templateId === initialTemplateId) {
      const initialSubcategories = Array.from(
        new Set([...savedInitialSubcategories]),
      );
      helpers.setValue(initialSubcategories);
    } else {
      helpers.setValue([]);
    }
  }, [
    templateId,
    initialTemplateId,
    subcategories,
    savedInitialSubcategories,
    helpers,
  ]);

  const handleCheckboxChange = (subcategoryId: number) => {
    const updatedValue = field.value.includes(subcategoryId)
      ? field.value.filter((id) => id !== subcategoryId)
      : [...field.value, subcategoryId];

    helpers.setValue(updatedValue);
  };

  return (
    <div className="flex flex-col gap-0">
      {subcategories?.map((subcategoryGroup, groupIndex) => (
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
