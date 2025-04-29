import React, { useState, useRef, useCallback } from 'react';
import Upload from '@mui/icons-material/Upload';
import Save from '@mui/icons-material/Save';
import Download from '@mui/icons-material/Download';
import Edit from '@mui/icons-material/Edit';
import Visibility from '@mui/icons-material/Visibility';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';

import { addNotification } from '../../../../../../../../../store/Notifications/notificationsSlice';
import { IContractAll } from '../../model/types';
import { useUploadPDFFileMutation } from '../../api/AllContractsTableApi';
import InputFile from '../InputFile/InputFile';
import { ADMIN_SERVER_BASE } from '../../../../../../../../../consts/url';
import { setOpenContractId } from '../../../../../../../../../store/CMS/cmsSlice';
import { useAppDispatch } from '../../../../../../../../../store/store';

interface ContractRowProps {
  contract: IContractAll;
}

const ContractRow: React.FC<ContractRowProps> = ({ contract }) => {
  const dispatch = useAppDispatch();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadPDFFile] = useUploadPDFFileMutation();
  const [isContractExisted, setIsContractExisted] = useState<boolean>(
    contract.type === 'Оформлен',
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleDownloadClick = useCallback(async () => {
    try {
      const isOnlineContract = contract.contractKind === 'Онлайн';
      const contentType = isOnlineContract
        ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        : 'application/pdf';
      const fileExtension = isOnlineContract ? 'docx' : 'pdf';

      const response = await fetch(
        `${ADMIN_SERVER_BASE}/api/downloadContract?id=${contract.id}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': contentType,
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
          `contract_${contract.id}.${fileExtension}`,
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
          message: 'Ошибка загрузки контракта',
          styles: 'ERROR',
        }),
      );
    }
  }, [contract, dispatch]);

  const handleSaveFile = () => {
    if (selectedFile) {
      const formData = new FormData();
      formData.append('document', selectedFile);

      uploadPDFFile({ document: formData, id: contract.id })
        .then(() => {
          dispatch(
            addNotification({
              message: 'Файл успешно загружен',
              styles: 'SUCCESS',
            }),
          );
          setIsContractExisted(true);
        })
        .catch(() => {
          dispatch(
            addNotification({
              message: 'Ошибка загрузки файла',
              styles: 'ERROR',
            }),
          );
        });
    }
    setSelectedFile(null);
  };

  const handleShowContractRequest = () => {
    dispatch(setOpenContractId(contract.id));
  };

  return (
    <>
      <TableCell>{contract.fullName ?? ''}</TableCell>
      <TableCell>{contract.phone ?? ''}</TableCell>
      <TableCell>{contract.countryRegion ?? ''}</TableCell>
      <TableCell>{contract.numberContract ?? ''}</TableCell>
      <TableCell>{contract.contractKind ?? ''}</TableCell>
      <TableCell
        style={{ color: contract.type === 'Оформлен' ? 'green' : 'red' }}
      >
        {contract.type ?? ''}
      </TableCell>
      <TableCell align="center">
        {contract.contractKind === 'Онлайн' ? (
          <Tooltip title="Просмотреть заявку">
            <IconButton
              aria-label="view"
              onClick={handleShowContractRequest}
              size="small"
            >
              <Visibility />
            </IconButton>
          </Tooltip>
        ) : (
          <>
            {!selectedFile && !isContractExisted && (
              <Tooltip title="Загрузить файл">
                <IconButton
                  aria-label="upload"
                  onClick={handleUploadClick}
                  size="small"
                  disabled={!!selectedFile}
                >
                  <Upload />
                </IconButton>
              </Tooltip>
            )}
            {selectedFile && (
              <Tooltip title="Сохранить файл">
                <IconButton
                  aria-label="save"
                  onClick={handleSaveFile}
                  disabled={!selectedFile}
                  size="small"
                >
                  <Save />
                </IconButton>
              </Tooltip>
            )}
            {(isContractExisted || selectedFile) && (
              <Tooltip title="Изменить файл">
                <IconButton
                  aria-label="edit"
                  disabled={!selectedFile && !isContractExisted}
                  size="small"
                  onClick={handleUploadClick}
                >
                  <Edit />
                </IconButton>
              </Tooltip>
            )}
            <InputFile
              onChange={handleFileChange}
              contractId={contract.id}
              ref={fileInputRef}
            />
          </>
        )}
        {isContractExisted && (
          <Tooltip title="Скачать файл">
            <IconButton
              aria-label="download"
              onClick={handleDownloadClick}
              size="small"
            >
              <Download />
            </IconButton>
          </Tooltip>
        )}
      </TableCell>
    </>
  );
};

export default ContractRow;
