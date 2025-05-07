import { HandIcon } from '@heroicons/react/outline';
import { useFormikContext } from 'formik';
import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import React, { ChangeEvent, ReactNode, useRef, useState } from 'react';
import LoaderAbsolute from '../../../UI/Loaders/LoaderAbsolute';

export const isFileImage = (
  file: File,
  name: string,
  callback: ({ name, message }: { name: string; message: string }) => void,
) => {
  if (file.size === 0 || !file.type.match('image.*')) {
    callback({ name, message: 'Это не изображение!' });
    return false;
  }
  return true;
};

const FormikSingleImageUploadField = ({
  name,
  label = '',
  children,
  description = '',
}: {
  name: string;
  label?: string;
  description?: string;
  children?: ReactNode;
}) => {
  const { t } = useTranslation('modals');
  if (label === '') label = t('upload-photo');

  const { setFieldValue, setErrors } = useFormikContext();
  const [image, setImage] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);

  const resizerCanvasRef = useRef<HTMLCanvasElement>(null);
  const inputFieldRef = useRef<HTMLInputElement>(null);

  const saveOriginal = async (file: File) => {
    const img = await file.arrayBuffer();
    setImage(_arrayBufferToBase64(img));
    setFieldValue(name, file);
    setImageLoading(false);
  };

  const resize = async (file: File) => {
    const img = await createImageBitmap(file, { resizeQuality: 'high' });
    const canvas = resizerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const multiplier = 0.5;
    canvas.width = 1280;
    canvas.height = canvas.width * (img.height / img.width);

    const oc = document.createElement('canvas');
    const octx = oc.getContext('2d');
    if (!octx) return;

    oc.width = img.width * multiplier;
    oc.height = img.height * multiplier;
    octx.drawImage(img, 0, 0, oc.width, oc.height);
    octx.drawImage(oc, 0, 0, oc.width * multiplier, oc.height * multiplier);

    ctx.drawImage(
      oc,
      0,
      0,
      oc.width * multiplier * 2,
      oc.height * multiplier * 2,
      0,
      0,
      canvas.width * 2,
      canvas.height * 2,
    );

    canvas.toBlob(
      async (blob) => {
        if (!blob) return;
        const buf = await blob.arrayBuffer();
        setImage(_arrayBufferToBase64(buf));
        setFieldValue(name, blob);
        setImageLoading(false);
      },
      'image/jpeg',
      1,
    );
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    setImageLoading(true);
    setIsHovered(false);
    e.preventDefault();
    e.stopPropagation();

    try {
      const file = e.dataTransfer.files[0];
      if (!file || !isFileImage(file, name, setErrors)) return;
      file.size > 4_000_000 ? await resize(file) : await saveOriginal(file);
    } catch (error) {
      console.error(error);
    }
    setImageLoading(false);
  };

  const handleDeleteImage = () => {
    setImage('');
    setFieldValue(name, '');
  };

  const handleInputFieldChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setImageLoading(true);
    e.preventDefault();
    e.stopPropagation();

    try {
      const file = e.target.files?.[0];
      if (!file || !isFileImage(file, name, setErrors)) return;
      file.size > 4_000_000 ? await resize(file) : await saveOriginal(file);
    } catch (error) {
      console.error(error);
    }

    setImageLoading(false);
  };

  return (
    <>
      <div className="boldText mb-6">{label}</div>
      <p className="smallText mb-3">{description}</p>
      {children}
      <canvas className="h-0 w-0" ref={resizerCanvasRef} />

      {(image.length < 1 || imageLoading) && (
        <div
          onClick={() => inputFieldRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          onMouseLeave={() => setIsHovered(false)}
          onDragEnter={() => setIsHovered(true)}
          onDragLeave={() => setIsHovered(false)}
          className="h-24 overflow-hidden w-full mb-3 relative group cursor-pointer bg-slate-50 rounded border flex items-center justify-center"
        >
          {imageLoading && (
            <LoaderAbsolute size="sm" borderColor="border-slate-400/80" />
          )}
          <input
            type="file"
            name="file"
            ref={inputFieldRef}
            className="hidden scale-0"
            onChange={handleInputFieldChange}
          />
          {!imageLoading && (
            <>
              {isHovered && (
                <div className="absolute pointer-events-none inset-2 border-slate-400/80 animate-fadein border-dashed border-[3px] h-auto w-auto" />
              )}
              <div className="text-sm animate-fadein pointer-events-none absolute w-full space-y-2 h-full flex flex-col items-center justify-center top-0 left-0 text-slate-500/80 group-hover:hidden">
                <span>{t('drag-img-here')}</span>
                <HandIcon className="h-5 w-5 text-slate-500/80" />
              </div>
              <span className="text-sm animate-fadein pointer-events-none absolute w-full h-full hidden items-center justify-center top-0 left-0 text-slate-500/80 group-hover:flex">
                {t('select-file')}...
              </span>
            </>
          )}
        </div>
      )}

      {image && (
        <>
          <div className="h-80 animate-fadein relative w-full object-cover rounded overflow-hidden">
            <Image
              objectFit="cover"
              alt="uploaded image"
              layout="fill"
              src={`data:image/jpg;base64, ${image}`}
            />
          </div>
          <div className="w-full animate-fadein text-sm flex justify-end">
            <button
              onClick={handleDeleteImage}
              type="button"
              className="btn-transparent"
            >
              {t('delete')}
            </button>
          </div>
        </>
      )}
    </>
  );
};

export default FormikSingleImageUploadField;

export function _arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return window.btoa(binary);
}
