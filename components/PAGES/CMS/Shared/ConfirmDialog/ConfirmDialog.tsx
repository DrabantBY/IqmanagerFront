import { Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';
import Button from 'components/UI/Buttons/Button';


interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
}

const ConfirmDialog = ({
  open,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Удалить',
  cancelText = 'Отменить',
}: ConfirmDialogProps) => {
  return (
    <Dialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
      <DialogTitle className="title">{title}</DialogTitle>
      <DialogContent className="subtitle">
        <Typography
            variant="body1"
            sx={{
              py: 1,
              color: 'text.secondary',
            }}
          >
            {message}
          </Typography>
      </DialogContent>
      <DialogActions className="px-6 pb-4 flex gap-4">
        <Button
          title={confirmText}
          style="TRANSPARENT"
          onClick={onConfirm}
          overwriteBtnStyle="w-fit px-[24px] py-[8px]"
        />
        <Button
          title={cancelText}
          style="FANCY"
          type="button"
          onClick={onCancel}
        />
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
