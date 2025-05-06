import React, { useState, forwardRef, useEffect } from 'react';
import { useField, useFormikContext } from 'formik';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { Grid } from '@mui/material';

interface FormicInputImageProps {
  name: string;
  multiple?: boolean;
  label?: string;
  description?: string;
  handleResetPreview?: (arg: boolean) => void;
  resetPreview?: boolean;
  disabled?: boolean;
}

const FormicInputImage = forwardRef<HTMLInputElement, FormicInputImageProps>(
  function FormicInputImage(
    {
      name,
      multiple = true,
      label,
      description,
      handleResetPreview,
      resetPreview,
      disabled = false,
    },
    ref,
  ) {
    const { setFieldValue } = useFormikContext();
    const [field, meta] = useField(name);
    const [previewImages, setPreviewImages] = useState<string[]>([]);

    useEffect(() => {
      if (resetPreview) {
        setPreviewImages([]);
      }
    }, [resetPreview]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;

      const files = event.target.files;
      if (files && files.length > 0) {
        const selectedFiles = multiple ? Array.from(files) : [files[0]];
        setFieldValue(name, selectedFiles);

        const previewUrls = Array.from(files).map((file) =>
          URL.createObjectURL(file),
        );
        setPreviewImages(previewUrls);
        if (handleResetPreview) {
          handleResetPreview(true);
        }
      }
    };

    return (
      <Box>
        <input
          type="file"
          accept="image/*,.jpg,.jpeg,.png,.web"
          id={name}
          onChange={handleFileChange}
          multiple={multiple}
          ref={ref}
          style={{ display: 'none' }}
          disabled={disabled}
        />

        <label htmlFor={name}>
          <Button
            variant="contained"
            component="span"
            color="primary"
            startIcon={<PhotoCameraIcon />}
            disabled={disabled}
          >
            {label || 'Выбрать изображения'}
          </Button>
        </label>

        <Typography variant="body2" color="textSecondary" mt={1}>
          {description ||
            'Выберите одно или несколько изображений (не более 10Mb каждое):'}
        </Typography>

        {previewImages.length > 0 && (
          <Grid container spacing={2}>
            {previewImages.map((src, index) => (
              <Grid size={{ xs: 12, sm: 6 }} key={index}>
                <img
                  src={src}
                  alt={`preview-${index}`}
                  className="rounded-md w-[150px]"
                />
              </Grid>
            ))}
          </Grid>
        )}

        {meta.touched && meta.error ? (
          <Typography color="error" variant="body2">
            {meta.error}
          </Typography>
        ) : null}
      </Box>
    );
  },
);

export default FormicInputImage;
