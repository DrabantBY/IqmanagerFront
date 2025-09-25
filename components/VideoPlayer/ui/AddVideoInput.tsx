import React, { useState } from 'react';
import { Input } from '../../UI/Input/Input';
import { Tooltip, IconButton } from '@mui/material';
import UploadIcon from '@mui/icons-material/Upload';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import UndoIcon from '@mui/icons-material/Undo';
import CloseIcon from '@mui/icons-material/Close';

interface AddVideoInputProps {
  name: string;
  maxFileSizeMb?: number;
  onFilesChange: (files: { video: File; preview?: File }[]) => void;
  multiple?: boolean;
}

export default function AddVideoInput({
  name,
  maxFileSizeMb = 200,
  onFilesChange,
  multiple = false,
}: AddVideoInputProps) {
  const [videos, setVideos] = useState<{ video: File; preview?: File }[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []);

    const invalidFiles = newFiles.filter(
      (file) => file.size > maxFileSizeMb * 1024 * 1024,
    );
    if (invalidFiles.length > 0) {
      setError(`Файл не должен превышать ${maxFileSizeMb}MB.`);
      return;
    }

    setError(null);
    const updatedVideos = [
      ...videos,
      ...newFiles.map((file) => ({ video: file })),
    ];
    setVideos(updatedVideos);

    onFilesChange && onFilesChange(updatedVideos);

    e.target.value = '';
  };

  const handleRemoveVideo = (index: number) => {
    const updatedVideos = videos.filter((_, i) => i !== index);
    setVideos(updatedVideos);
    onFilesChange && onFilesChange(updatedVideos);
  };

  const handlePreviewUpload = (index: number, previewFile: File) => {
    const updatedVideos = videos.map((item, i) =>
      i === index ? { ...item, preview: previewFile } : item,
    );
    setVideos(updatedVideos);
    onFilesChange && onFilesChange(updatedVideos);
  };

  const handlePreviewFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      handlePreviewUpload(index, file);
    }
  };

  const handlePreviewRemove = (index: number) => {
    const updatedVideos = videos.map((item, i) =>
      i === index ? { ...item, preview: undefined } : item,
    );
    setVideos(updatedVideos);
    onFilesChange && onFilesChange(updatedVideos);
  };

  return (
    <div className="flex flex-col gap-4">
      {error && <p className="text-red-500 text-sm">{error}</p>}

      {multiple || videos.length === 0 ? (
        <Input
          type="file"
          accept="video/*"
          multiple={multiple}
          name={name}
          label={
            videos.length === 0
              ? 'Видео (не более 200Mb):'
              : 'Добавить еще видео:'
          }
          onChange={handleFileChange}
          required={false}
        />
      ) : null}
      <div className="flex flex-col gap-2">
        {videos.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-gray-100 p-2 rounded-md"
          >
            <span className="text-sm mr-2">{item.video.name}</span>
            <div className="flex items-center gap-2">
              <Tooltip title="Загрузить обложку для видео">
                <IconButton component="label" size="small">
                  <UploadIcon />
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => handlePreviewFileChange(e, index)}
                  />
                </IconButton>
              </Tooltip>

              {item.preview && (
                <>
                  <Tooltip title="Обложка успешно добавлена">
                    <CheckCircleIcon className="text-green-500" />
                  </Tooltip>
                  <Tooltip title="Удалить обложку">
                    <IconButton
                      size="small"
                      onClick={() => handlePreviewRemove(index)}
                    >
                      <UndoIcon />
                    </IconButton>
                  </Tooltip>
                </>
              )}
              <Tooltip title="Удалить видео">
                <IconButton
                  size="small"
                  onClick={() => handleRemoveVideo(index)}
                >
                  <CloseIcon />
                </IconButton>
              </Tooltip>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
