import React, { useState } from 'react';
import { Input } from '../../UI/Input/Input';
import PDFPreview from '../PDFPreview/PDFPreview';

interface InputPDFProps {
  name: string;
  maxFileSizeMb?: number;
  onFilesChange: (files: File[]) => void;
  multiple?: boolean;
}

export default function InputPDF({
  name,
  maxFileSizeMb = 200,
  onFilesChange,
  multiple = false,
}: InputPDFProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFiles = Array.from(e.target.files || []);

    const invalidFiles = newFiles.filter(
      (file) => file.size > maxFileSizeMb * 1024 * 1024,
    );
    if (invalidFiles.length > 0) {
      setError(`Каждый файл не должен превышать ${maxFileSizeMb}MB.`);
      return;
    }

    setError(null);

    const updatedFiles = [...files, ...newFiles];
    setFiles(updatedFiles);

    onFilesChange(updatedFiles);

    e.target.value = '';
  };

  const handleRemoveFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    onFilesChange(updated);
  };

  return (
    <div className="flex flex-col gap-4">
      {error && <p className="text-red-500 text-sm">{error}</p>}

      {(multiple || files.length === 0) && (
        <Input
          type="file"
          multiple={multiple}
          accept="application/pdf"
          name={name}
          label={
            files.length === 0
              ? 'Файл (PDF, не более 200MB):'
              : 'Добавить еще файлы:'
          }
          onChange={handleFileChange}
          required={false}
        />
      )}

      <div className="flex flex-col gap-2">
        {files.map((file, index) => (
          <PDFPreview
            key={index}
            fileName={file.name}
            onRemove={() => handleRemoveFile(index)}
          />
        ))}
      </div>
    </div>
  );
}
