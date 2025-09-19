import type { AdminCategoryType } from '..//types';

import { memo } from 'react';

import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';

type CategoryAdminNavProps = {
  list: AdminCategoryType.Data[];
  callback: (id: number | string) => void;
};

export const CategoryAdminNav = memo(
  ({ list, callback }: CategoryAdminNavProps) => {
    return (
      <ButtonGroup
        size="small"
        variant="contained"
        sx={{ mt: 2 }}
        color="success"
      >
        {list.map(({ id, categoryNames }, index) => (
          <Button
            disabled={index === list.length - 1}
            key={id}
            onClick={() => {
              callback(id);
            }}
          >
            {categoryNames}
          </Button>
        ))}
      </ButtonGroup>
    );
  },
);
