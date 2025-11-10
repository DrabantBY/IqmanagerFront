import { useFormikContext } from 'formik';

import React, { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

import { AppState } from '../../../../../store/store';
import ExtrasContainer from '../../../../PAGES/SinglePost/Sections/ExtrasContainer';
import type { PostType } from '@common/types';

const ExtraSelectionForm = (props: { postData: PostType.Description }) => {
  const { setFieldValue } = useFormikContext();

  const selectedExtras = useSelector(
    (state: AppState) => state.selectedEvent.extras,
  );

  const updateExtras = useCallback(() => {
    setFieldValue('extras', selectedExtras);
  }, [selectedExtras, setFieldValue]);

  useEffect(() => {
    updateExtras();
  }, [updateExtras]);

  return (
    <div className="mb-6">
      {props.postData &&
        props.postData.extra.map((extra, index) => (
          <ExtrasContainer
            postCurrency={props.postData.currency}
            mode="MODAL"
            extra={extra}
            key={`order-modal-extra-selection-${index}`}
          />
        ))}
    </div>
  );
};

export default ExtraSelectionForm;
