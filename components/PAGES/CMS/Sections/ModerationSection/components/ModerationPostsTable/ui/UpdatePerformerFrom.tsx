import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Autocomplete,
  Button,
  CircularProgress,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useState, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';
import {
  setPostOnModerationStatus,
  setSelectedPostOnModeration,
} from '../../../../../../../../store/CMS/cmsSlice';
import { AppState, useAppDispatch } from '../../../../../../../../store/store';
import {
  useChangePostOwnerMutation,
  useGetAllModerationPostsQuery,
  useSearchPerfQuery,
} from '../api/ModerationPostsTableApi';
import { PerformerI } from 'components/PAGES/CMS/Sections/UsersSection/components/PerformersTable/model/types';
import { skipToken } from '@reduxjs/toolkit/query';
import { useShowAlert } from '@common/hooks';
import useDebounce from 'hooks/useDebounce';

interface Props {
  page: number;
  size: number;
}

const UpdatePerformerForm: React.FC<Props> = ({ page, size }) => {
  const showAlert = useShowAlert();

  const dispatch = useAppDispatch();
  const { selectedPostOnModeration: selectedPost, postOnModerationStatus } =
    useSelector((s: AppState) => s.CMS);

  const [isDialogOpen, setDialogOpen] = useState(false);
  const [selectedPerformer, setSelectedPerformer] = useState<PerformerI | null>(
    null,
  );

  const [inputValue, setInputValue] = useState('');
  const debouncedTerm = useDebounce(inputValue, 300);

  const searchParams = useMemo(() => {
    const term = (debouncedTerm || '').trim();

    if (term.length < 2) return skipToken;

    if (/^\d+$/.test(term)) return { id: +term };
    if (/^\+?\d[\d\s()-]{5,}$/.test(term)) return { phone: term };

    return { fullName: term };
  }, [debouncedTerm]);

  const { data: performers = [], isFetching } =
    useSearchPerfQuery(searchParams);

  const { refetch } = useGetAllModerationPostsQuery({ page, size });
  const [changeOwner, { isLoading: isSaving }] = useChangePostOwnerMutation();

  useEffect(
    () => setDialogOpen(postOnModerationStatus === 'change-performer'),
    [postOnModerationStatus],
  );

  const close = () => {
    setDialogOpen(false);
    dispatch(setPostOnModerationStatus(null));
    dispatch(setSelectedPostOnModeration(null));
    setSelectedPerformer(null);
    setInputValue('');
  };

  const handleSave = async () => {
    if (!selectedPost || !selectedPerformer) return;
    try {
      const res = await changeOwner({
        postId: selectedPost.id,
        performerId: selectedPerformer.id,
      }).unwrap();
      if (res === 'Owner changed') {
        refetch();
        showAlert({
          message: 'Исполнитель обновлён',
          type: 'SUCCESS',
          delay: 8000,
        });
      } else {
        showAlert({
          message: 'Ошибка обновления',
          type: 'ERROR',
          delay: 8000,
        });
      }
    } catch {
      showAlert({
        message: 'Не удалось изменить исполнителя. Попробуйте позже.',
        type: 'ERROR',
        delay: 8000,
      });
    } finally {
      close();
    }
  };

  return (
    <Dialog open={isDialogOpen} onClose={close} fullWidth maxWidth="sm">
      <DialogTitle>
        Изменить исполнителя поста
        <IconButton
          sx={{ position: 'absolute', right: 8, top: 8 }}
          onClick={close}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Autocomplete
          options={performers}
          filterOptions={(options) => options}
          loading={isFetching}
          value={selectedPerformer}
          onChange={(_, v) => setSelectedPerformer(v)}
          inputValue={inputValue}
          onInputChange={(_, v) => setInputValue(v)}
          getOptionLabel={(o) =>
            `${o.name}${o.lastName ? ' ' + o.lastName : ''} (${o.phone})`
          }
          noOptionsText={
            debouncedTerm.length >= 2
              ? 'Не найдено'
              : 'Введите минимум 2 символа'
          }
          renderInput={(params) => (
            <TextField
              {...params}
              label="Поиск по ID, ФИО, телефону"
              fullWidth
              InputProps={{
                ...params.InputProps,
                endAdornment: (
                  <>
                    {isFetching && <CircularProgress size={20} />}
                    {params.InputProps.endAdornment}
                  </>
                ),
              }}
            />
          )}
        />

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          disabled={!selectedPerformer || isSaving}
          onClick={handleSave}
        >
          {isSaving ? 'Сохраняем…' : 'Сохранить'}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default UpdatePerformerForm;
