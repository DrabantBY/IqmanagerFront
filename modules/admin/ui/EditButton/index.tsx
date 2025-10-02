import { memo } from 'react';

import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';

type EditButtonProps = {
  onClick: () => void;
};

export const EditButton = memo((props: EditButtonProps) => {
  return (
    <Tooltip title="редактировать" placement="left" arrow>
      <Fab size="small" color="secondary" {...props}>
        <EditOutlinedIcon />
      </Fab>
    </Tooltip>
  );
});
