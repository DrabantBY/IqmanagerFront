import { useState } from 'react';
import TableCell from '@mui/material/TableCell';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { PerformerI } from '../../model/types';

import { useLazySwitchPerformerBlockStatusQuery } from '../../api/AppPerformersTableApi';
import PerformerSideInfoModal from '../PerformerSideInfoModal';
import { useShowAlert } from '@common/hooks';

interface PerformerRowProps {
  performer: PerformerI;
  refetch: () => void;
}

const PerformerRow: React.FC<PerformerRowProps> = ({ performer, refetch }) => {
  const [switchPerformerBlockStatus] = useLazySwitchPerformerBlockStatusQuery();
  const showAlert = useShowAlert();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBlockClick = async () => {
    try {
      switchPerformerBlockStatus(performer.id)
        .unwrap()
        .then(() => {
          refetch();

          showAlert({
            message: 'Статус Исполнителя изменен',
            type: 'SUCCESS',
            delay: 8000,
          });
        })
        .catch((err) => {
          if (err.data === 'Performer block status switched') {
            refetch();

            showAlert({
              message: 'Статус Исполнителя изменен',
              type: 'SUCCESS',
              delay: 8000,
            });
          } else {
            showAlert({
              message: 'Произошла ошибка с изменением статуса Исполнителя',
              type: 'ERROR',
              delay: 8000,
            });
          }
        });
    } catch (e) {
      showAlert({
        message: 'Произошла ошибка с изменением статуса Исполнителя',
        type: 'ERROR',
        delay: 8000,
      });
    }
  };

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      <TableCell>{performer.id ?? ''}</TableCell>
      <TableCell>
        {(performer.name ?? '') + ' ' + (performer.lastName ?? '')}
      </TableCell>
      <TableCell>{performer.phone ?? ''}</TableCell>
      <TableCell>{performer.web ?? ''}</TableCell>
      {/* <TableCell>{performer.code ?? ''}</TableCell> // nobody knows what it is */}
      <TableCell align="center">
        <Checkbox checked={Boolean(performer.contract)} disabled />
      </TableCell>
      <TableCell align="center">
        <Tooltip
          title={
            performer.blocked
              ? 'Разблокировать исполнителя'
              : 'Заблокировать исполнителя'
          }
        >
          <IconButton
            onClick={handleBlockClick}
            color={performer.blocked ? 'secondary' : 'primary'}
          >
            {performer.blocked ? <LockIcon /> : <LockOpenIcon />}
          </IconButton>
        </Tooltip>
        <Tooltip title="Доп. информация исполнителя">
          <IconButton onClick={handleOpenModal} color={'primary'}>
            <InfoOutlinedIcon />
          </IconButton>
        </Tooltip>
      </TableCell>
      {isModalOpen && (
        <PerformerSideInfoModal
          performerId={performer.id}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default PerformerRow;
