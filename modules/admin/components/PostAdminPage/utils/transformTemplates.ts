import { AdminTemplateType } from '@admin/types';

export const transformTemplates = (templates: AdminTemplateType.Data[][]) =>
  templates.map((item) =>
    item.reduce<{
      value: number | string;
      label: string;
    }>(
      (acc, { name }) => {
        if (!acc.label) {
          acc.label = name;
        } else {
          acc.label = `${acc.label} / ${name}`;
        }

        return acc;
      },
      { value: item.at(-1)?.id ?? '', label: '' },
    ),
  );
