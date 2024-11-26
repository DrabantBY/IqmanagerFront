import Button from '../../UI/Buttons/Button';

interface DeletePostFormProps {
  onAccept: () => void;
  onCancel: () => void;
}

export const DeletePostForm = (props: DeletePostFormProps) => {
  const { onAccept, onCancel } = props;

  return (
    <div className="flex flex-col gap-10">
      <p className="title">Вы уверены, что хотите удалить пост?</p>
      <div className="flex gap-4">
        <Button
          onClick={onAccept}
          title="Удалить"
          style="TRANSPARENT"
          overwriteBtnStyle="w-fit px-[24px] py-[8px]"
        />
        <Button
          type="button"
          onClick={onCancel}
          title="Отменить"
          style="FANCY"
        />
      </div>
    </div>
  );
};
