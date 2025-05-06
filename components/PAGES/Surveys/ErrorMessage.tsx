'use client';

import React from 'react';
import { Warning as WarningIcon } from '@mui/icons-material';

interface ErrorMessagesProps {
  errors: Record<string, string>;
}

const ErrorMessages = ({ errors }: ErrorMessagesProps) => {
  if (Object.keys(errors).length === 0) return null;

  return (
    <div className="smallText my-4 text-red-700">
      <h3 className="mb-2 flex items-center">
        <WarningIcon fontSize="small" style={{ marginRight: 8 }} />
        Для отправки формы, пожалуйста, исправьте ошибки:
      </h3>
      {Object.keys(errors).map((key, index) => (
        <div key={key} className="flex items-center">
          <p>
            {index + 1}. {errors[key]}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ErrorMessages;
