import type { AdminTypes } from '@admin/types';

import { useState, useEffect } from 'react';
import { ModerationAdminService } from '@admin/services/ModerationAdminService';

import { transformTableRowData } from '@admin/utils';

import { AdminTable } from '@admin/ui';

export const ModerationAdminSection = () => {
  const [state, setState] = useState<AdminTypes.PostResponse>({
    post: [],
    size: 0,
  });

  useEffect(() => {
    ModerationAdminService.fetchAllPosts().then(setState).catch(console.error);
  }, []);

  return state.post && state.post.length > 0 ? (
    <AdminTable
      tableTitle="Модерация постов"
      headers={Object.keys(state.post[0])}
      rows={transformTableRowData(state.post)}
    />
  ) : null;
};
