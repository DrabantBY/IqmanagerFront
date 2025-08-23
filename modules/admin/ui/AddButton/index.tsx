import { memo } from 'react';

import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/AddBox';

type AddButtonProps = {
  onClick: () => void;
};

export const AddButton = memo((props: AddButtonProps) => {
  return (
    <Button size="small" variant="outlined" startIcon={<AddIcon />} {...props}>
      Добавить
    </Button>
  );
});
