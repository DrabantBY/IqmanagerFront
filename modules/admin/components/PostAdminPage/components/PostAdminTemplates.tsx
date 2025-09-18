import { memo } from 'react';

import { AdminSelect, AdminCheckbox } from '@admin/ui';

import { usePostAdminTemplateState } from '../hooks';
import { transformTemplates } from '../utils';

import Stack from '@mui/material/Stack';

type PostAdminTemplatesProps = {
  templateId: number;
  subcategoryIds: number[];
};

export const PostAdminTemplates = memo(
  ({ templateId, subcategoryIds }: PostAdminTemplatesProps) => {
    const { options, templates, currentId, changeCurrentId } =
      usePostAdminTemplateState(templateId);

    return (
      <>
        <AdminSelect
          label="категория / шаблон"
          name="template"
          value={currentId}
          onChange={changeCurrentId}
          options={options.map(({ id, name }) => ({ value: id, label: name }))}
        />

        <Stack spacing={1}>
          {transformTemplates(templates).map(({ value, label }, index) => (
            <AdminCheckbox
              key={index}
              label={label}
              name="subcategory"
              defaultChecked={subcategoryIds.some((id) => id == value)}
              value={value}
            />
          ))}
        </Stack>
      </>
    );
  },
);
