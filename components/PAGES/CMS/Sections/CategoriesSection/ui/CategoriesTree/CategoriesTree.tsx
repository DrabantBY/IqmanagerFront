import clsx from 'clsx';
import React, { useEffect, useState } from 'react';
import { LoaderSmall } from '../../../../../../UI/Loaders/LoaderSmall';
import { useGetAllCmsCategoriesQuery } from '../../api/cmsCategoriesApi';
import { Category } from '../../model/types/Category';


interface CategoriesTreeProps {
  parentId?: number;
  onSelectCategory: (category: Category) => void;
  selectedCategoryId?: number;
}

const CategoriesTree: React.FC<CategoriesTreeProps> = ({
  onSelectCategory,
  parentId = 1665,
  selectedCategoryId,
}) => {
  const [expandedCategories, setExpandedCategories] = useState<number[]>([]);

  const { data: categories, isLoading } = useGetAllCmsCategoriesQuery({
    parentId,
  });

  useEffect(() => {
    if (categories && categories.length > 0) {
      const findCategory = categories.find(
        (cat) => cat.id === selectedCategoryId,
      );
      if (findCategory) {
        onSelectCategory(findCategory);
      }
    }
  }, [categories, onSelectCategory, selectedCategoryId]);

  const toggleCategory = (id: number) => {
    setExpandedCategories((prev) =>
      prev.includes(id) ? prev.filter((catId) => catId !== id) : [...prev, id],
    );
  };

  const handleCategoryClick = (category: Category) => {
    onSelectCategory(category);
    if (!category.itsEnd) {
      toggleCategory(category.id);
    }
  };

  if (isLoading) {
    return <LoaderSmall/>;
  }

  return (
    <ul className="flex flex-col gap-y-2 w-full">
      {categories?.map((category) => (
        <li
          key={category.id}
          className="boldText cursor-pointer flex flex-col gap-y-2"
        >
          <div
            className={clsx(
              {'bg-iqBlue': selectedCategoryId === category.id },
              {'bg-[#f8f8f8]': selectedCategoryId !== category.id },
              'flex items-center  p-2 border-[1px] border-solid border-[#ddd] rounded-[4px] hover:bg-iqGray transition-colors',
            )}
            onClick={() => handleCategoryClick(category)}
          >
            {category.categoryNames}
            {!category.itsEnd && (
              <span
                className={clsx(
                  'ml-auto transition-transform',
                  { 'rotate-90': expandedCategories.includes(category.id) },
                  { 'rotate-0': !expandedCategories.includes(category.id) },
                )}
              >
                ▶
              </span>
            )}
          </div>
          <div
            className={clsx(
              'overflow-hidden transition-all bg-[#f0f4f8] pl-4'
            )}
          >
            {expandedCategories.includes(category.id) && !category.itsEnd && (
              <CategoriesTree
                onSelectCategory={onSelectCategory}
                parentId={category.id}
                selectedCategoryId={selectedCategoryId}
              />
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default CategoriesTree;
