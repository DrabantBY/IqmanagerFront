import { CheckIcon } from "@heroicons/react/outline";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { toggleModalOff } from "../../../store/Modal/modalSlice";

const ModalSuccess = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(toggleModalOff());
    }, 800);
    return () => {
      clearTimeout(timer);
    };
  }, [dispatch]);

  return (
    <div className="relative h-full w-full min-h-[500px]">
      <div
        className={`animate-popup absolute top-0 left-0 transform  flex flex-col justify-center items-center h-full w-full`}
      >
        <div className="bg-green-400  p-5 shrink-0 rounded-full flex items-center justify-center">
          <CheckIcon className="h-36 w-36 text-slate-50" />
        </div>
      </div>
    </div>
  );
};

export default ModalSuccess;
