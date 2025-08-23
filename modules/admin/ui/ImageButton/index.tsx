import type { ChangeEvent } from 'react';

import { useRef } from 'react';

import IconButton from '@mui/material/IconButton';
import AddPhoto from '@mui/icons-material/AddAPhoto';

type ImageButtonProps = {
  onChange: (value: ChangeEvent<HTMLInputElement>) => void;
};

export const ImageButton = (props: ImageButtonProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const onClick = () => {
    inputRef.current?.click();
  };

  return (
    <>
      <input type="file" accept="image/*" hidden ref={inputRef} {...props} />

      <IconButton aria-label="add image" onClick={onClick}>
        <AddPhoto />
      </IconButton>
    </>
  );
};
