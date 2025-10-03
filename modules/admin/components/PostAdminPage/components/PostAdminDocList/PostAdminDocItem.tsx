import Link from 'next/link';

import { memo } from 'react';

import { API } from '@common/const';

import Paper from '@mui/material/Paper';
import Tooltip from '@mui/material/Tooltip';
import ListItem from '@mui/material/ListItem';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import DownloadIcon from '@mui/icons-material/Download';
import ListItemButton from '@mui/material/ListItemButton';

type PostAdminDocItemProps = {
  path: string;
  postId: string | number;
  docId: string | number;
  remove: (postId: string | number, docId: string | number) => Promise<void>;
};

export const PostAdminDocItem = memo(
  ({ path, postId, docId, remove }: PostAdminDocItemProps) => {
    return (
      <ListItem
        component={Paper}
        sx={{ mb: 2 }}
        secondaryAction={
          <Tooltip title="удалить документ" placement="bottom" arrow>
            <IconButton onClick={() => remove(postId, docId)}>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        }
      >
        <Tooltip title="скачать документ" placement="bottom" arrow>
          <ListItemButton component={Link} href={API.ADMIN.DOCS(path)} download>
            <ListItemIcon>
              <DownloadIcon />
            </ListItemIcon>
            <ListItemText primary={path} />
          </ListItemButton>
        </Tooltip>
      </ListItem>
    );
  },
);
