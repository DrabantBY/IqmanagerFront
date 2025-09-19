import { memo, useState } from 'react';

import { POST_STATUS_LIST, PostStatusEnum } from '../const';

import Fab from '@mui/material/Fab';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';

type PostAdminStatusMenuProps = {
  postId: string | number;
  defaultValue: PostStatusEnum;
  action: (id: string | number, status: PostStatusEnum) => Promise<void>;
};

export const PostAdminStatusMenu = memo(
  ({ postId, defaultValue, action }: PostAdminStatusMenuProps) => {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    return (
      <div>
        <Fab
          size="small"
          color="primary"
          onClick={(e) => setAnchorEl(e.currentTarget)}
        >
          <FactCheckOutlinedIcon />
        </Fab>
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
