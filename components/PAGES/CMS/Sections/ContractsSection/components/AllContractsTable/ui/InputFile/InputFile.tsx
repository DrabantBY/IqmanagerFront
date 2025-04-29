import React, { forwardRef } from 'react';

interface InputFilePropsI {
  onChange: (
    event: React.ChangeEvent<HTMLInputElement>,
    contractId: number,
  ) => void;
  contractId: number;
}

const InputFile = forwardRef<HTMLInputElement, InputFilePropsI>(
  function InputFile({ onChange, contractId }, ref) {
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (event.target.files && event.target.files[0]) {
        onChange(event, contractId);
      }
    };

    return (
      <input
        type="file"
        accept=".pdf"
        style={{ display: 'none' }}
        onChange={handleFileChange}
        ref={ref}
      />
    );
  },
);

export default InputFile;
