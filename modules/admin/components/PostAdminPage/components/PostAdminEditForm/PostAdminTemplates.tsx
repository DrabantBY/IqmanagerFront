import type { AdminTemplateType } from '@admin/types';
import type { SelectChangeEvent } from '@mui/material/Select';

import { memo } from 'react';

import { AdminSelect, AdminCheckbox } from '@admin/ui';

import { transformTemplates } from '../../utils';

import Stack from '@mui/material/Stack';

type PostAdminTemplatesProps = {
  subcategoryIds: number[];
  options: AdminTemplateType.Data[];
  templates: AdminTemplateType.Data[][];
  value: number;
  onChange: (e: SelectChangeEvent) => void;
};

export const PostAdminTemplates = memo(
  ({
    subcategoryIds,
    options,
    templates,
    ...other
  }: PostAdminTemplatesProps) => {
    const idSet = new Set(subcategoryIds);

    return (
      <>
        <AdminSelect
          label="категория / шаблон"
          name="template"
          options={options.map(({ id, name }) => ({ value: id, label: name }))}
          {...other}
        />

        <Stack spacing={1}>
          {transformTemplates(templates).map(({ value, label }) => (
            <AdminCheckbox
              key={value}
              label={label}
              name="subcategory"
              defaultChecked={idSet.has(value)}
              value={value}
            />
          ))}
        </Stack>
      </>
    );
  },
);
