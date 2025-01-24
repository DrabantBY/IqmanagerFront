import React from 'react';
import { IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

interface ImagePreviewProps {
  src: string;
  alt?: string;
  onRemove?: () => void;
  width?: string | number;
  height?: string | number;
}

export default function ImagePreview ({
  src,
  alt = 'Фото превью',
  onRemove,
  width = '8rem',
  height = '8rem',
}: ImagePreviewProps){
  return (
    <div
      className="relative border rounded-md overflow-hidden"
      style={{ width, height }}
    >
      <IconButton
        size="small"
        onClick={onRemove}
        style={{
          position: 'absolute',
          top: '4px',
          right: '4px',
          zIndex: 9999,
          backgroundColor: 'rgba(255,255,255,0.8)',
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
      <img
        src={src}
        alt={alt}
        className="object-cover w-full h-full"
      />
    </div>
  );
};
