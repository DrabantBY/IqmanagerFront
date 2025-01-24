import React, { useState } from 'react';
import { Input } from '../../UI/Input/Input';
import ImagePreview from '../ImagePreview/ImagePreview';

interface InputImagesProps {
  name: string;
  maxFileSizeMb?: number;
  onFilesChange: (files: File[]) => void;
  label: string;
  multiple?: boolean;
}

export default function InputImages({
  name,
  maxFileSizeMb = 20,
  onFilesChange,
  label,
  multiple = false,
}: InputImagesProps) {
  const [photos, setPhotos] = useState<{ file: File; preview: string }[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []);

    const invalidFiles = newFiles.filter(
      (file) => file.size > maxFileSizeMb * 1024 * 1024
    );
    if (invalidFiles.length > 0) {
      setError(`Каждое фото не должно превышать ${maxFileSizeMb}MB.`);
      return;
    }

    setError(null);

    const newPhotos = newFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    const updatedPhotos = [...photos, ...newPhotos];
    setPhotos(updatedPhotos);
    onFilesChange([...photos.map((p) => p.file), ...newFiles]);

    e.target.value = '';
  };

  const handleRemovePhoto = (index: number) => {
    const updatedPhotos = photos.filter((_, i) => i !== index);
    setPhotos(updatedPhotos);
    onFilesChange(updatedPhotos.map((p) => p.file));
  };

  return (
    <div className="flex flex-col gap-4">
      {error && <p className="text-red-500 text-sm">{error}</p>}

      {(multiple || photos.length === 0) && (
        <Input
          type="file"
          accept="image/*,.jpg,.jpeg,.png,.webp"
          multiple={multiple}
          name={name}
          label={
            photos.length === 0
              ? label
              : 'Добавить еще фото:'
          }
          onChange={handleFileChange}
          required={false}
        />
      )}

      <div className="flex flex-wrap gap-4">
        {photos.map((item, index) => (
          <ImagePreview
            key={index}
            src={item.preview}
            alt="Фото превью"
            onRemove={() => handleRemovePhoto(index)}
            width="8rem"
            height="8rem"
          />
        ))}
      </div>
    </div>
  );
}
