import type { ChangeEvent } from 'react';

import Fab from '@mui/material/Fab';
import PostAddOutlinedIcon from '@mui/icons-material/PostAddOutlined';

type DocsButtonProps = {
  id: string | number;
  change: (e: ChangeEvent<HTMLInputElement>, id: string | number) => void;
  multiple?: boolean;
};

export const DocsButton = ({ id, change, multiple }: DocsButtonProps) => {
  return (
    <Fab size="small" color="info" component="label">
      <PostAddOutlinedIcon />
      <input
        type="file"
        accept=".pdf,.doc,.docx,.rtf,.xls,.xlsx,.ppt,.pptx,.odt,.odp"
        hidden
        multiple={multiple}
        onChange={(e) => change(e, id)}
      />
    </Fab>
  );
};
