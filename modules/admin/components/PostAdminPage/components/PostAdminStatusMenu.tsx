import { memo, useState } from 'react';

import { POST_STATUS_LIST, POST_STATUS_ENUM } from '../const';

import Fab from '@mui/material/Fab';
import Menu from '@mui/material/Menu';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';

type PostAdminStatusMenuProps = {
  postId: string | number;
  defaultValue: POST_STATUS_ENUM;
  action: (id: string | number, status: POST_STATUS_ENUM) => Promise<void>;
};

export const PostAdminStatusMenu = memo(
  ({ postId, defaultValue, action }: PostAdminStatusMenuProps) => {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    return (
      <div>
        <Tooltip title="выбор статуса" placement="left" arrow>
          <Fab
            size="small"
            color="primary"
            onClick={(e) => setAnchorEl(e.currentTarget)}
          >
            <FactCheckOutlinedIcon />
          </Fab>
        </Tooltip>
        <Menu
          anchorEl={anchorEl}
          open={!!anchorEl}
          onClose={() => setAnchorEl(null)}
        >
          <MenuItem disabled>Изменить статус</MenuItem>

          {POST_STATUS_LIST.map(({ value, label }) => (
            <MenuItem
              key={value}
              selected={defaultValue === value}
              onClick={async () => {
                await action(postId, value);
                setAnchorEl(null);
              }}
            >
              {label}
            </MenuItem>
          ))}
        </Menu>
      </div>
    );
  },
);
