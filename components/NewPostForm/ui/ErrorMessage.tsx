import React from 'react';
import { Warning as WarningIcon } from '@mui/icons-material';
import { Errors } from '../model/types/post';

const ErrorMessages = ({
  errors,
  isEdit,
}: {
  errors: Errors;
  isEdit: boolean;
}) => {
  return (
    Object.keys(errors).length > 0 && (
      <div className="smallText my-4 text-red-700">
        <h3 className="mb-2">
          <WarningIcon fontSize="small" style={{ marginRight: 8 }} />
          Для {isEdit ? 'редактирования' : 'создания'} объявления, пожалуйста,
          заполните все обязательные поля, отмеченные *:
        </h3>
        {Object.keys(errors).map((key, index) => (
          <div key={key} className="flex items-center">
            <p>
              {index + 1}. {errors[key]}
            </p>
          </div>
        ))}
      </div>
    )
  );
};

export default ErrorMessages;
