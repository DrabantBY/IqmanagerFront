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
  const { showAlertSuccess, showAlertError } = useShowAlert();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBlockClick = async () => {
    try {
      switchPerformerBlockStatus(performer.id)
        .unwrap()
        .then(() => {
          refetch();

          showAlertSuccess('Статус Исполнителя изменен');
        })
        .catch((err) => {
          if (err.data === 'Performer block status switched') {
            refetch();

            showAlertSuccess('Статус Исполнителя изменен');
          } else {
            showAlertError('Произошла ошибка с изменением статуса Исполнителя');
          }
        });
    } catch {
      showAlertError('Произошла ошибка с изменением статуса Исполнителя');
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
