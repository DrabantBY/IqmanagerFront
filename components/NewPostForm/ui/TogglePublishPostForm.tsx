import Button from '../../UI/Buttons/Button';

interface TogglePublishStatusPostFormProps {
  onAccept: () => void;
  onCancel: () => void;
  action: 'hide' | 'publish';
}

export const TogglePublishStatusPostForm = (
  props: TogglePublishStatusPostFormProps,
) => {
  const { onAccept, onCancel } = props;

  return (
    <div className="flex flex-col gap-10">
      {props.action === 'hide' ? (
        <p className="title">Вы уверены, что хотите снять с публикации пост?</p>
      ) : (
        <p className="title">Опубликовать пост?</p>
      )}
      <div className="flex gap-4">
        <Button
          onClick={onAccept}
          title={
            props.action === 'hide' ? 'Снять с публикации' : 'Опубликовать'
          }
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
