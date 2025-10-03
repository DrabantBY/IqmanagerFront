import type { ChangeEvent } from 'react';

import Fab from '@mui/material/Fab';
import Tooltip from '@mui/material/Tooltip';
import NoteAddOutlinedIcon from '@mui/icons-material/NoteAddOutlined';

type DocsButtonProps = {
  id: string | number;
  change: (e: ChangeEvent<HTMLInputElement>, id: string | number) => void;
  multiple?: boolean;
};

export const DocsButton = ({ id, change, multiple }: DocsButtonProps) => {
  return (
    <Tooltip title="добавить документ" placement="left" arrow>
      <Fab size="small" color="info" component="label">
        <NoteAddOutlinedIcon />
        <input
          type="file"
          accept=".pdf,.doc,.docx,.rtf,.xls,.xlsx,.ppt,.pptx,.odt,.odp"
          hidden
          multiple={multiple}
          onChange={(e) => change(e, id)}
        />
      </Fab>
    </Tooltip>
  );
};
