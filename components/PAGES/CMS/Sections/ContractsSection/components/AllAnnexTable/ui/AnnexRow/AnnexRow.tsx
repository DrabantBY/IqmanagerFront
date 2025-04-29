import React, { useCallback } from 'react';
import Download from '@mui/icons-material/Download';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { AnnexI } from '../../model/types';
import { TemplateEnum } from '../../../../../../Shared/types';
import { addNotification } from '../../../../../../../../../store/Notifications/notificationsSlice';
import { ADMIN_SERVER_BASE } from '../../../../../../../../../consts/url';
import { useAppDispatch } from '../../../../../../../../../store/store';

interface UserRowProps {
  annex: AnnexI;
}

//TODO: discuss what functionality in needed for annexes and
// whether there is alwais the 'executed' status and ability to download file

const AnnexRow: React.FC<UserRowProps> = ({ annex }) => {
  const dispatch = useAppDispatch();

  const handleDownloadClick = useCallback(async () => {
    try {
      const response = await fetch(
        `${ADMIN_SERVER_BASE}/api/downloadDocs?key=${annex.path}`,
        {
          method: 'GET',
          headers: {
            'Content-Type':
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          },
          credentials: 'include',
        },
      );

      const res = await response.blob();
      if (res) {
        const url = window.URL.createObjectURL(res);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute(
          'download',
          `annex_to_contract_${annex.contractNumber}.docx`,
        );
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);

        setTimeout(() => {
          window.URL.revokeObjectURL(url);
        }, 100);
      } else {
        throw new Error('Invalid response data');
      }
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Ошибка загрузки приложения',
          styles: 'ERROR',
        }),
      );
    }
  }, [annex, dispatch]);

  return (
    <>
      <TableCell>{annex.fullNamePerformer ?? ''}</TableCell>
      <TableCell>{annex.performerPhone ?? ''}</TableCell>
      <TableCell align="center">{TemplateEnum[annex.type] ?? ''}</TableCell>
      <TableCell align="center">{annex.contractNumber ?? ''}</TableCell>
      <TableCell align="center">
        <Tooltip title="Скачать файл">
          <IconButton
            aria-label="download"
            onClick={handleDownloadClick}
            size="small"
          >
            <Download />
          </IconButton>
        </Tooltip>
      </TableCell>
    </>
  );
};

export default AnnexRow;
