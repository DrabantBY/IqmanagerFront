import React, { useState, forwardRef } from 'react';
import { useField, useFormikContext } from 'formik';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import DescriptionIcon from '@mui/icons-material/Description';

interface FormicInputTextFileProps {
  name: string;
  multiple?: boolean;
}

const FormicInputTextFile = forwardRef<HTMLInputElement, FormicInputTextFileProps>(
  function FormicInputTextFile ({ name, multiple = false }, ref) {
    const { setFieldValue } = useFormikContext();
    const [field, meta] = useField(name);
    const [fileName, setFileName] = useState<File[] | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files;

      if (files && files.length > 0) {
        const selectedFiles = multiple ? Array.from(files) : [files[0]];
        setFieldValue(name, selectedFiles);
        setFileName(selectedFiles);
      }

      // if (files && files.length > 0 ) {
      //   const selectedFile = files[0];
      //   setFieldValue(name, selectedFile);
      //   setFileName(selectedFile);
      // }
    };

    return (
      <Box>
        <input
          type="file"
          accept=".pdf"
          id={name}
          onChange={handleFileChange}
          multiple={multiple}
          ref={ref}
          style={{ display: 'none' }}
        />

        <label htmlFor={name}>
          <Button
            variant="contained"
            component="span"
            color="primary"
            startIcon={<DescriptionIcon />}
          >
            {multiple ? 'Выбрать файлы' : 'Выбрать файл'}
          </Button>
        </label>

        <Typography variant="body2" color="textSecondary" mt={1}>
          {multiple ? 'Выберите один или несколько .pdf файлов' : 'Выберите один .pdf файл'}
        </Typography>

        {fileName && fileName?.length > 0 && (
          <Box mt={2}>
            {fileName?.map((file, index) => (
              <Typography variant="body2" key={index}>
                {file.name}
              </Typography>
            ))}
          </Box>
        )}
        {meta.touched && meta.error ? (
          <Typography color="error" variant="body2">
            {meta.error}
          </Typography>
        ) : null}
      </Box>
    );
  }
);

export default FormicInputTextFile;
