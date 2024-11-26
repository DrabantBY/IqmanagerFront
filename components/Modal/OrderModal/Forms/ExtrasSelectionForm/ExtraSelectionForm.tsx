import { useFormikContext } from 'formik';
// import { useRouter } from 'next/router';
import React, { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';
// import { useGetPostByIdQuery } from '../../../../../store/api/iqmApi';
import { IndividualPost } from '../../../../../store/Posts/postByIdSlice';
import { AppState } from '../../../../../store/store';
import ExtrasContainer from '../../../../PAGES/SinglePost/Sections/ExtrasContainer';
// import { LocalesEnum } from '../../../LanguageAndLocation/LanguageSelection';

const ExtraSelectionForm = (props: { postData: IndividualPost }) => {
  // const locale = useRouter().locale;
  const { setFieldValue } = useFormikContext();
  // const selectedEventId = useSelector(
  //   (state: AppState) => state.selectedEvent.id,
  // );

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
