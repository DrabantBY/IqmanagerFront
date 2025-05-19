import { XCircleIcon } from '@heroicons/react/solid';
import { useFormikContext } from 'formik';
import { useTranslation } from 'next-i18next';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useWindowSize } from '../../../../hooks/useWindowSize';
import { _arrayBufferToBase64 } from './FormikSingleImageUploadField';

const CustomFormikCanvasInput = ({ fieldName }: { fieldName: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [lastX, setLastX] = useState<number | null>(null);
  const [lastY, setLastY] = useState<number | null>(null);
  const [largeCanvas, setLargeCanvas] = useState(false);
  const [canvasTouched, setCanvasTouched] = useState(false);
  const { height, width } = useWindowSize();
  const [needSkip, setNeedSkip] = useState(false);
  const [signature, setSignature] = useState<string | null>(null);
  const { setFieldValue, values } = useFormikContext<Record<string, File>>();

  useEffect(() => {
    const updateImage = async () => {
      const file = values[fieldName];
      if (file) {
        const buf = await file.arrayBuffer();
        setSignature(_arrayBufferToBase64(buf));
      }
    };
    updateImage();
  }, [fieldName, values]);

  useEffect(() => {
    const refCopy = canvasRef;
    if (!refCopy.current) return;
    const rect = refCopy.current.getBoundingClientRect();
    const scaleX = refCopy.current.width / rect.width;
    const scaleY = refCopy.current.height / rect.height;
    const ctx = refCopy.current.getContext('2d');
    if (!ctx) return;

    ctx.strokeStyle = '#000000';
    ctx.filter = 'blur(0.1px)';

    const handleMouseStart = (e: MouseEvent) => {
      setCanvasTouched(true);
      const y = (e.clientY - rect.top) * scaleY;
      const x = (e.clientX - rect.left) * scaleX;
      ctx.moveTo(x, y);
      setLastX(x);
      setLastY(y);
    };

    const handleMouseEnd = () => {
      setLastX(null);
      setLastY(null);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (e.buttons === 1 && ctx && lastX !== null && lastY !== null) {
        const y = (e.clientY - rect.top) * scaleY;
        const x = (e.clientX - rect.left) * scaleX;
        ctx.moveTo(lastX, lastY);
        ctx.lineWidth = 1.5;
        if (!needSkip) {
          ctx.lineTo(x, y);
          ctx.stroke();
        }
        setLastX(x);
        setLastY(y);
        if (needSkip) setNeedSkip(false);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      setCanvasTouched(true);
      const y = (e.touches[0].clientY - rect.top) * scaleY;
      const x = (e.touches[0].clientX - rect.left) * scaleX;
      ctx.moveTo(x, y);
      setLastX(x);
      setLastY(y);
    };

    const handleTouchEnd = (e: TouchEvent) => {
      e.preventDefault();
      setLastX(null);
      setLastY(null);
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const y = (e.touches[0].clientY - rect.top) * scaleY;
      const x = (e.touches[0].clientX - rect.left) * scaleX;
      ctx.lineTo(x, y);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.closePath();
      ctx.moveTo(x, y);
      setLastX(x);
      setLastY(y);
    };

    const handleResize = () => {
      setLastX(null);
      setLastY(null);
    };

    refCopy.current.addEventListener('resize', handleResize);
    refCopy.current.addEventListener('mousedown', handleMouseStart);
    refCopy.current.addEventListener('mouseup', handleMouseEnd);
    refCopy.current.addEventListener('mousemove', handleMouseMove);
    refCopy.current.addEventListener('touchstart', handleTouchStart);
    refCopy.current.addEventListener('touchend', handleTouchEnd);
    refCopy.current.addEventListener('touchmove', handleTouchMove);

    return () => {
      if (!refCopy.current) return;
      refCopy.current.removeEventListener('resize', handleResize);
      refCopy.current.removeEventListener('mousedown', handleMouseStart);
      refCopy.current.removeEventListener('mouseup', handleMouseEnd);
      refCopy.current.removeEventListener('mousemove', handleMouseMove);
      refCopy.current.removeEventListener('touchstart', handleTouchStart);
      refCopy.current.removeEventListener('touchend', handleTouchEnd);
      refCopy.current.removeEventListener('touchmove', handleTouchMove);
    };
  }, [lastX, lastY, height, width, largeCanvas, needSkip, signature]);

  const handleClearCanvas = () => {
    setSignature(null);
    setFieldValue(fieldName, null);
    setCanvasTouched(false);
    setLastX(null);
    setLastY(null);

    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.beginPath();
      }
    }
  };

  const handleSaveSignature = async () => {
    if (!canvasRef.current) return;
    canvasRef.current.toBlob(
      async (blob) => {
        if (!blob) return;
        const buf = await blob.arrayBuffer();
        setSignature(_arrayBufferToBase64(buf));
        setFieldValue(fieldName, blob);
      },
      'image/png',
      1,
    );
  };

  const { t } = useTranslation('modals');
  return (
    <>
      {!signature && (
        <>
          <div
            className={`${
              largeCanvas ? 'w-full h-64 scale-150' : 'w-full h-64'
            } cursor-crosshair group  bg-white transition-all relative border rounded`}
          >
            <div
              className={`absolute ${
                canvasTouched ? 'opacity-0' : 'opacity-100'
              } group-hover:opacity-0 transition-opacity pointer-events-none text-slate-500/70 p-6 top-0 left-0 h-full w-full flex items-center justify-center`}
            >
              {t('sign-mouse-finger')}
            </div>

            <canvas ref={canvasRef} className="h-full bg-transparent w-full" />
            {largeCanvas && (
              <div className="absolute top-0 right-0 items-center animate-fadein flex justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setLargeCanvas(false);
                    setNeedSkip(true);
                  }}
                  className="text-[10px] mr-2 btn-transparent p-0"
                >
                  {t('done-btn')}
                </button>
                <button
                  type="button"
                  onClick={handleClearCanvas}
                  className="text-[10px] mr-2 btn-transparent p-0"
                >
                  {t('clear')}
                </button>
                <XCircleIcon
                  onClick={() => {
                    setNeedSkip(true);
                    setLargeCanvas(false);
                  }}
                  className=" h-7 w-7 p-1 cursor-pointer text-slate-500/60"
                />
              </div>
            )}
          </div>

          <div className="w-full my-4 flex justify-start md:justify-between">
            <button
              type="button"
              onClick={handleClearCanvas}
              className="btn-transparent"
            >
              {t('clear')}
            </button>
            <button
              type="button"
              onClick={() => {
                setNeedSkip(true);
                setLargeCanvas(true);
              }}
              className="hidden md:block btn-transparent"
            >
              {t('magnify')}
            </button>
          </div>
        </>
      )}
      {signature && (
        <div className="w-full relative h-64 rounded border animate-fadein">
          <Image
            objectFit="scale-down"
            alt="uploaded image"
            layout="fill"
            src={`data:image/jpg;base64, ${signature}`}
          />
        </div>
      )}
      {!signature && canvasTouched && (
        <button
          type="button"
          onClick={handleSaveSignature}
          className="btn-secondary animate-fadein w-full"
        >
          {t('confirm')}
        </button>
      )}
      {signature && (
        <div className="w-full mt-4 flex flex-start">
          <button
            type="button"
            className="btn-transparent"
            onClick={handleClearCanvas}
          >
            {t('delete')}
          </button>
        </div>
      )}
    </>
  );
};

export default CustomFormikCanvasInput;
