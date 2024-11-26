// тестовая страница

import React, { useState } from 'react';
import Button from '../components/UI/Buttons/Button';

const TstUI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  return (
    <div className="flex flex-col space-y-6 my-10">
      <div className="flex flex-col space-y-5 w-96 h-40 bg-gray-200 rounded">
        <div>
          <input
            type="checkbox"
            onChange={() => setIsLoading((val) => !val)}
            value="isLoading"
            name=""
            id=""
          />
          loading
        </div>
        <div>
          <input
            type="checkbox"
            onChange={() => setDisabled((val) => !val)}
            value="disabled"
            name=""
            id=""
          />
          disabled
        </div>
      </div>
      <Button
        style="FANCY"
        title="FANCY"
        isLoading={isLoading}
        disabled={disabled}
      />
      <Button
        style="TRANSPARENT"
        title="TRANSPARENT"
        isLoading={isLoading}
        disabled={disabled}
      />
      <Button
        style="PRIMARY"
        title="PRIMARY"
        isLoading={isLoading}
        disabled={disabled}
        overwriteBtnStyle="w-20"
      />
      <Button
        style="GHOST"
        title="GHOST"
        isLoading={isLoading}
        disabled={disabled}
      />
    </div>
  );
};

export default TstUI;
