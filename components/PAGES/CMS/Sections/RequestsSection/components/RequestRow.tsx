import TableCell from '@mui/material/TableCell';
import React, { FC, useState } from 'react';
import {
  useAddAdminToRequestMutation,
  useGetAdminsToControlRequestQuery,
  useSetCommentMutation,
} from '../api/requestsApi';
import { Request } from '../model/types/requests';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import SaveIcon from '@mui/icons-material/Save';
import CircularProgress from '@mui/material/CircularProgress';
import Tooltip from '@mui/material/Tooltip';
import { addNotification } from '../../../../../../store/Notifications/notificationsSlice';
import Visibility from '@mui/icons-material/Visibility';
import { setOpenRequestId } from '../../../../../../store/CMS/cmsSlice';
import { useAppDispatch } from '../../../../../../store/store';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import { Clear, Done, Edit } from '@mui/icons-material';
import Typography from '@mui/material/Typography';
import Collapse from '@mui/material/Collapse';

interface RequestRowProps {
  request: Request;
  refetch: () => void;
}

const RequestRow: FC<RequestRowProps> = ({ request, refetch }) => {
  const [adminId, setAdminId] = useState<number | null>(null);
  const [isAssigning, setIsAssigning] = useState(false);
  const [addAdminToRequest] = useAddAdminToRequestMutation();
  const { data: admins, isLoading: adminsLoading } =
    useGetAdminsToControlRequestQuery();
  const dispatch = useAppDispatch();
  const [isEditingComment, setIsEditingComment] = useState(false);
  const [comment, setComment] = useState(request.commentFromAdmin ?? '');
  const [
    setCommentRequest,
    { isLoading: savingComment },
  ] = useSetCommentMutation();

  const saveComment = async () => {
    try {
      await setCommentRequest({ id: request.id, comment }).unwrap();
      setIsEditingComment(false);
      refetch();
    } catch {
      dispatch(addNotification({ message: 'Ошибка сохранения комментария', styles: 'ERROR' }));
    }
  };
  
  const cancelEdit = () => {
    setIsEditingComment(false);
    setComment(request.commentFromAdmin ?? '');
  };
  

  const handleSave = async () => {
    if (adminId && request.id) {
      try {
        addAdminToRequest({ requestId: request.id, adminId })
          .unwrap()
          .then(() => {
            setIsAssigning(false);
            refetch();
          })
          .catch((err) => {
            if (err.data === 'AdminData added to RequestForm') {
              setIsAssigning(false);
              refetch();
            } else {
              throw new Error('Error with adding admin to request');
            }
          });
      } catch (error) {
        dispatch(
          addNotification({
            message: 'Ошибка выбора администратора',
            styles: 'ERROR',
          }),
        );
      }
    }
  };

  const handleAssign = () => {
    setIsAssigning(true);
  };

  const handleShowContractRequest = () => {
    dispatch(setOpenRequestId(request.id));
  };

  const rawComment = request.commentFromAdmin ?? '—';
  const preview =
    rawComment.length > 150 ? `${rawComment.slice(0, 150)}…` : rawComment;


  return (
    <>
      <TableCell>{request.id ?? ''}</TableCell>
      <TableCell>{request.name ?? ''}</TableCell>
      <TableCell align="center">{request.phone ?? ''}</TableCell>
      <TableCell align="center">
        {!request.control ? (
          isAssigning ? (
            adminsLoading ? (
              <CircularProgress size={24} />
            ) : (
              <div className="flex gap-2">
                <Select
                  value={adminId ?? ''}
                  onChange={(e) => setAdminId(Number(e.target.value))}
                  displayEmpty
                  size="small"
                >
                  <MenuItem value="" disabled>
                    Выберите администратора
                  </MenuItem>
                  {admins?.map((admin) => (
                    <MenuItem key={admin.id} value={admin.id}>
                      {`№ ${admin.id} ${admin?.name ?? ''} ${admin?.lastName ?? ''}`}
                    </MenuItem>
                  ))}
                </Select>
                <Tooltip title="Назначить администратора">
                  <IconButton
                    onClick={handleSave}
                    color="primary"
                    disabled={!adminId}
                  >
                    <SaveIcon />
                  </IconButton>
                </Tooltip>
              </div>
            )
          ) : (
            <Button
              onClick={handleAssign}
              variant="contained"
              color="primary"
              className="bg-slate-600"
            >
              Взять в работу
            </Button>
          )
        ) : (
          (() => {
            const selectedAdmin = admins?.find(
              (admin) => admin.id === request.control,
            );
            return selectedAdmin
              ? `№ ${selectedAdmin.id} ${selectedAdmin.name ?? ''} ${selectedAdmin.lastName ?? ''}`
              : 'Не найден';
          })()
        )}
      </TableCell>
      <TableCell align="center" sx={{ minWidth: 220, position: 'relative' }}>
        <Box position="relative" paddingRight={4}>
          <Collapse in={isEditingComment} timeout={300} unmountOnExit>
            <Box display="flex" flexDirection="column" gap={1}>
              <TextField
                multiline
                minRows={2}
                maxRows={6}
                fullWidth
                variant="outlined"
                size="small"
                value={comment}
                autoFocus
                placeholder="Введите комментарий..."
                onChange={(e) => setComment(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') cancelEdit();
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    saveComment();
                  }
                }}
              />
              <Box display="flex" justifyContent="flex-end" gap={1}>
                {savingComment ? (
                  <CircularProgress size={20} />
                ) : (
                  <>
                    <Tooltip title="Сохранить">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={saveComment}
                        disabled={!comment.trim()}
                      >
                        <Done fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Отменить">
                      <IconButton size="small" onClick={cancelEdit}>
                        <Clear fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </>
                )}
              </Box>
            </Box>
          </Collapse>

          <Collapse in={!isEditingComment} timeout={300} unmountOnExit>
            <>
              <Tooltip title={rawComment}>
                <Typography
                  variant="caption"
                  sx={{
                    maxWidth: 180,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: 'block',
                  }}
                >
                  {preview}
                </Typography>
              </Tooltip>

              <Tooltip title="Редактировать комментарий">
                <IconButton
                  size="small"
                  onClick={() => setIsEditingComment(true)}
                  sx={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                  }}
                >
                  <Edit fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          </Collapse>
        </Box>
      </TableCell>

      <TableCell align="center">
        {new Date(request.dateOrder).toLocaleString() ?? ''}
      </TableCell>
      <TableCell align="center">
        <Tooltip title="Просмотреть заявку">
          <IconButton
            aria-label="view"
            onClick={handleShowContractRequest}
            size="small"
          >
            <Visibility />
          </IconButton>
        </Tooltip>
      </TableCell>
    </>
  );
};

export default RequestRow;
