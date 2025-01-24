import React from 'react';
import { IconButton, Tooltip } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DownloadIcon from '@mui/icons-material/Download';

interface PDFPreviewProps {
  fileName: string;
  onRemove: () => void;
  onDownload?: () => void;
}

export default function PDFPreview ({
  fileName,
  onRemove,
  onDownload,
}: PDFPreviewProps) {
  const MAX_WORD_LENGTH = 20;
  const truncatedFileName =
    fileName?.length > MAX_WORD_LENGTH ? `${fileName.substring(0, MAX_WORD_LENGTH)}...` : fileName;


  return (
    <div className="relative w-full flex flex-row items-center gap-2">
      <p className="text-sm truncate max-w-full">Файл: {truncatedFileName}</p>

      {onDownload && (
        <Tooltip title="Скачать файл">
          <IconButton aria-label="download" onClick={onDownload} size="small">
            <DownloadIcon />
          </IconButton>
        </Tooltip>
      )}

      <IconButton
        aria-label="remove"
        onClick={onRemove}
        size="small"
      >
        <CloseIcon />
      </IconButton>
    </div>
  );
};
