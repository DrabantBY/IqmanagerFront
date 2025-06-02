import { useState } from 'react';
import { Category } from '../model/types/Category';
import { Box, Button } from '@mui/material';
import CategoriesTree from './CategoriesTree/CategoriesTree';
import CreateCategory from './SelectedCategoryForm/CreateCategory';
import SelectedCategoryForm from './SelectedCategoryForm/SelectedCategoryForm';
import CreateTemplate from './SelectedCategoryForm/CreateTemplate';

const CMSCategoriesContainer = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [createTemplateMode, setCreateTemplateMode] = useState<boolean>(false);

  const handleCategorySelect = (category: Category) => {
    setCreateTemplateMode(false);
    setSelectedCategory(category);
  };

  const handleCreateTemplate = () => {
    setSelectedCategory(null);
    setCreateTemplateMode(true);
  };

  const handleCreateCategory = () => {
    setCreateTemplateMode(false);
    setSelectedCategory(null);
  };

  return (
    <div className="flex w-full gap-x-4 justify-between animate-fadein">
      <div className="flex flex-col gap-y-4 w-[300px] max-w-[300px] overflow-x-hidden shrink-0">
        <CategoriesTree
          onSelectCategory={handleCategorySelect}
          selectedCategoryId={selectedCategory?.id}
        />
      </div>
      <section
        className="
          bg-iqBg p-3 font-bold animate-fadein flex-grow
          sticky top-[90px] self-start                
        "
      >
        <div className="flex justify-between mb-5">
          <h2 className="subtitle font-bold mb-6">Информация о категории</h2>
          <Box display={'flex'} gap={5}>
            <Button
              variant="contained"
              className="bg-slate-600 self-center"
              onClick={handleCreateCategory}
            >
              Создать категорию
            </Button>
            <Button
              variant="contained"
              className="bg-slate-600 self-center"
              onClick={handleCreateTemplate}
            >
              Создать шаблон
            </Button>
          </Box>
        </div>
        {selectedCategory && !createTemplateMode && (
          <SelectedCategoryForm
            category={selectedCategory}
            onSelectCategory={handleCategorySelect}
            setSelectedCategory={setSelectedCategory}
          />
        )}
        {!selectedCategory && !createTemplateMode && (
          <CreateCategory setSelectedCategory={setSelectedCategory} />
        )}
        {createTemplateMode && (
          <CreateTemplate setCreateTemplateMode={setCreateTemplateMode} />
        )}
      </section>
    </div>
  );
};

export default CMSCategoriesContainer;
