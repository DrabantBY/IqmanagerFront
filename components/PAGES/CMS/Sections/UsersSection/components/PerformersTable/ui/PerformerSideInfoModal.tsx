import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  IconButton,
  TextField,
  Tooltip,
  Box,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';
import {
  useCreatePerformerSideInfoMutation,
  useDeletePerformerSideInfoMutation,
  useGetPerformerSideInfoQuery,
  useUpdatePerformerSideInfoMutation,
} from '../api/AppPerformersTableApi';
import ConfirmDialog from 'components/PAGES/CMS/Shared/ConfirmDialog/ConfirmDialog';

import { PerformerSideInfo } from '../model/types';
import { LoaderSmall } from 'components/UI/Loaders/LoaderSmall';
import { useShowAlert } from '@common/hooks';

interface PerformerSideInfoModalProps {
  performerId: number;
  onClose: () => void;
}

export default function PerformerSideInfoModal({
  performerId,
  onClose,
}: PerformerSideInfoModalProps) {
  const {
    data = [],
    refetch,
    isLoading,
  } = useGetPerformerSideInfoQuery({ performerId });
  const [createSideInfo] = useCreatePerformerSideInfoMutation();
  const [updateSideInfo] = useUpdatePerformerSideInfoMutation();
  const [deleteSideInfo] = useDeletePerformerSideInfoMutation();
  const showAlert = useShowAlert();

  const [editModeId, setEditModeId] = useState<number | null>(null);
  const [label, setLabel] = useState('');
  const [value, setValue] = useState('');

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [sideInfoToDelete, setSideInfoToDelete] = useState<number | null>(null);

  const handleEdit = (item: { id: number; label: string; value: string }) => {
    setEditModeId(item.id);
    setLabel(item.label);
    setValue(item.value);
  };

  const confirmDelete = (id: number) => {
    setSideInfoToDelete(id);
    setConfirmOpen(true);
  };

  const handleDeleteConfirmed = async () => {
    if (sideInfoToDelete == null) return;
    try {
      await deleteSideInfo({ performerId, sideInfoId: sideInfoToDelete });
      refetch();
    } catch {
      showAlert({
        message: 'Не удалось удалить информацию. Обратитесь в службу поддержки',
        type: 'ERROR',
        delay: 8000,
      });
    } finally {
      setConfirmOpen(false);
      setSideInfoToDelete(null);
    }
  };

  const handleSubmit = async () => {
    try {
      if (editModeId) {
        await updateSideInfo({
          performerId,
          sideInfoId: editModeId,
          performerSideInfoDTO: { label, value },
        });

        showAlert({
          message: 'Изменения сохранены',
          type: 'SUCCESS',
          delay: 8000,
        });
      } else {
        await createSideInfo({
          performerId,
          performerSideInfoDTO: { label, value },
        });

        showAlert({
          message: 'Информация добавлена',
          type: 'SUCCESS',
          delay: 8000,
        });
      }

      setEditModeId(null);
      setLabel('');
      setValue('');
      refetch();
    } catch {
      showAlert({
        message: 'Ошибка при сохранении. Обратитесь в службу поддержки.',
        type: 'ERROR',
        delay: 8000,
      });
    }
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        Дополнительная информация об исполнителе
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ overflowX: 'hidden' }}>
        <Box sx={{ maxHeight: 250, overflowY: 'auto', pr: 1 }}>
          {isLoading && <LoaderSmall />}
          {data.map((item: PerformerSideInfo) => (
            <Box
              key={item.id}
              display="flex"
              alignItems="flex-start"
              justifyContent="space-between"
              gap={1}
              my={1}
            >
              <Box
                sx={{
                  flex: 1,
                  overflowWrap: 'break-word',
                  wordBreak: 'break-word',
                }}
              >
                <p className="break-all whitespace-pre-wrap">
                  <strong>{item.label}:</strong> {item.value}
                </p>
              </Box>

              <Box sx={{ flexShrink: 0 }}>
                <Tooltip title="Редактировать">
                  <IconButton onClick={() => handleEdit(item)}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Удалить">
                  <IconButton onClick={() => confirmDelete(item.id)}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>
          ))}
        </Box>

        {data.length === 0 && !isLoading && (
          <Typography variant="body2" color="textSecondary" align="center">
            Дополнительная информация отсутствует.
          </Typography>
        )}

        <Box mt={3}>
          <TextField
            label="Тип пометки"
            fullWidth
            margin="dense"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
          />
          <TextField
            label="Значение"
            fullWidth
            margin="dense"
            multiline
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <Button
            onClick={handleSubmit}
            startIcon={editModeId ? <EditIcon /> : <AddIcon />}
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
            fullWidth
          >
            {editModeId ? 'Сохранить изменения' : 'Добавить'}
          </Button>
        </Box>
      </DialogContent>

      <ConfirmDialog
        open={confirmOpen}
        title="Удаление информации"
        message="Вы уверены, что хотите удалить эту информацию?"
        onConfirm={handleDeleteConfirmed}
        onCancel={() => {
          setConfirmOpen(false);
          setSideInfoToDelete(null);
        }}
      />
    </Dialog>
  );
}
