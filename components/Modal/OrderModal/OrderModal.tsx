import { useSelector } from "react-redux";
import { AppState } from "../../../store/store";
import ModalWrapper from "../Components/ModalWrapper";
import NewOrderContent from "./OrderContent";

const NewOrderModal = () => {
  const modalContent = useSelector((state: AppState) => state.modal.content);

  if (!modalContent) {
    return <NewOrderContent />;
  }

  return (
    <ModalWrapper max styles='bg-white'>
      <NewOrderContent fullWidth />
    </ModalWrapper>
  );

}

export default NewOrderModal;

