import React from 'react';
import { FormikValues } from 'formik';
import * as Yup from 'yup';

export interface Filter {
  id: number;
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  component?: React.ElementType;
  options?: Array<{ label: string | number; value: string | boolean | number }>;
}

export interface FilterFormProps {
  filters: Filter[];
  initialValues: FormikValues;
  validationSchema: Record<string, Yup.AnySchema>;
  openFlag?: boolean;
  onSubmit: (values: FormikValues) => void;
  onReset?: () => void;
}
