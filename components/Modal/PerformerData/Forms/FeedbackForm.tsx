import React, { useState, FormEventHandler, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ModalWrapper from '../../Components/ModalWrapper';
import 'tailwindcss/tailwind.css';
import { AppState, useAppDispatch } from '../../../../store/store';
import { basketAction } from '../../../../store/Basket/BasketSlice';
import { modalSlice } from '../../../../store/Modal/modalSlice';
import { useGiveFeedbackMutation } from '../services/giveFeedback';
import Button from '../../../UI/Buttons/Button';

const FeedbackForm = () => {
  const [stars, setStars] = useState(1);
  const [text, setText] = useState('');
  const [hoveredStar, setHoveredStar] = useState(0);
  const orderId = useSelector((state: AppState) => state.basket.id);
  const dispatch = useAppDispatch();
  const [giveFeedback, { isLoading, error, status }] =
    useGiveFeedbackMutation();

  const handleStarClick = (starValue) => {
    setStars(starValue + 1); // Установить значение звезды от 1 до 5
    setHoveredStar(starValue);
  };

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    if (orderId === null) {
      console.error('orderId is null, cannot send feedback');
      return;
    }
    try {
      giveFeedback({ stars, text, orderId });
    } catch (error) {
      console.error('Ошибка при отправке отзыва:', error.data);
    }
  };

  useEffect(() => {
    console.log({ isLoading, error, status, text });
    if (status === 'fulfilled') {
      dispatch(basketAction.removeId());
      dispatch(modalSlice.actions.toggleModalOn('SUCCESS'));
      console.log('Отзыв успешно отправлен');
    }
    if (error) {
      // @ts-expect-error aaa
      if (error.data === 'Successfully') {
        dispatch(basketAction.removeId());
        dispatch(modalSlice.actions.toggleModalOn('SUCCESS'));
        console.log('Отзыв успешно отправлен');
      }
    }
  }, [dispatch, error, isLoading, status, text]);

  if (orderId === null) {
    return (
      <ModalWrapper max>
        <div className="text-center py-8 text-red-600 font-bold">
          Ошибка: отсутствует ID заказа
        </div>
      </ModalWrapper>
    );
  }  

  return (
    <ModalWrapper max>
      <form onSubmit={handleSubmit} className="w-full">
        <div className="flex items-center justify-center">
          {[...Array(5)].map((_, index) => (
            <svg
              key={index}
              xmlns="http://www.w3.org/2000/svg"
              className={`h-10 w-10 fill-current cursor-pointer ${
                index <= hoveredStar ? 'text-iqGradientColor' : 'text-iqGray'
              }`}
              viewBox="0 0 24 24"
              onMouseEnter={() => setHoveredStar(index)}
              onMouseLeave={() => setHoveredStar(stars - 1)}
              onClick={() => handleStarClick(index)}
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7.4L12 16.8l-5.3 4.6 2.3-7.4-6-4.6h7.6L12 2z"
              />
            </svg>
          ))}
        </div>
        <div className="mb-4">
          <label className="block boldText mb-3">
            Текст отзыва:
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="textArea mt-2 block w-full text rounded-md p-2"
              required
            />
          </label>
        </div>
        <div>
          <Button
            type="submit"
            disabled={isLoading}
            style="FANCY"
            title="Отправить отзыв"
            // className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          />
        </div>
      </form>
    </ModalWrapper>
  );
};

export default FeedbackForm;
