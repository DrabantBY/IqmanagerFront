import { useSelector } from 'react-redux';
import { AppState } from '../../../../../store/store';
import PersonalPerformerForm from './PersonalPerformerForm/PersonalPerformerForm';

const PersonalSection = () => {
  const userData = useSelector((state: AppState) => state.header.data);

  return (
    <div className="animate-fadein w-full py-4">
      {userData ? (
        <div>
          <PersonalPerformerForm />
        </div>
      ) : (
        <p>Необходимо авторизоваться</p>
      )}
    </div>
  );
};

export default PersonalSection;
