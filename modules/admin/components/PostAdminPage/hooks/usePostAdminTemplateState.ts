import type { SelectChangeEvent } from '@mui/material/Select';
import type { AdminTemplateType } from '@admin/types';

import { useCallback, useEffect, useState } from 'react';

import { TemplateAdminService } from '@admin/services';

export const usePostAdminTemplateState = (id: number) => {
  const [currentId, setCurrentId] = useState<number>(id);
  const [templates, setTemplates] = useState<AdminTemplateType.Data[][]>([]);

  useEffect(() => {
    TemplateAdminService.loadSublist(currentId)
      .then(setTemplates)
      .catch(console.error);
  }, [currentId]);

  const changeCurrentId = useCallback(
    (e: SelectChangeEvent) => setCurrentId(Number(e.target.value)),
    [],
  );

  return { templates, currentId, changeCurrentId };
};
