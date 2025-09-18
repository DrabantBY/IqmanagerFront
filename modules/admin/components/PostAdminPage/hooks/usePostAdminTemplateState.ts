import type { SelectChangeEvent } from '@mui/material/Select';

import type { AdminTemplateType } from '@admin/types';
import { useCallback, useEffect, useState } from 'react';

import { TemplateAdminService } from '@admin/services';

export const usePostAdminTemplateState = (id: string | number) => {
  const [currentId, setCurrentId] = useState<number | string>(id);
  const [options, setOptions] = useState<AdminTemplateType.Data[]>([]);
  const [templates, setTemplates] = useState<AdminTemplateType.Data[][]>([]);

  const changeCurrentId = useCallback(
    (e: SelectChangeEvent) => setCurrentId(e.target.value),
    [],
  );

  useEffect(() => {
    TemplateAdminService.loadList().then(setOptions).catch(console.error);
  }, []);

  useEffect(() => {
    TemplateAdminService.loadSublist(currentId)
      .then(setTemplates)
      .catch(console.error);
  }, [currentId]);

  return { options, templates, currentId, changeCurrentId };
};
