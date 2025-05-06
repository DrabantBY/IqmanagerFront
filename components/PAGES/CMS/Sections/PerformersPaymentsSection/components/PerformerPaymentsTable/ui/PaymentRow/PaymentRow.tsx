import TableCell from '@mui/material/TableCell';
import { setOpenTransactionId } from '../../../../../../../../../store/CMS/cmsSlice';
import {
  Visibility,
  CheckCircle,
  UploadFile,
  Download,
} from '@mui/icons-material';
import { Checkbox, IconButton, Tooltip } from '@mui/material';
import { PaymentPerformerI } from '../../model/types';
import { useCallback, useRef, useState } from 'react';
import { ADMIN_SERVER_BASE } from '../../../../../../../../../consts/url';
import { addNotification } from '../../../../../../../../../store/Notifications/notificationsSlice';
import {
  useAddPayToPerfPDFMutation,
  useMakePaidToPerfMutation,
} from '../../api/PerformerPaymentsApi';
import { LoaderMain } from '../../../../../../../../UI/Loaders/LoaderMain';
import { useAppDispatch } from '../../../../../../../../../store/store';

interface ClientPaymentRowPropsI {
  payment: PaymentPerformerI;
  refetch: () => void;
}

enum PaymentStatus {
  canceled = 'Отменен',
  succeeded = 'Успешный',
  pending = 'В ожидании',
}

function PaymentRow({ payment, refetch }: ClientPaymentRowPropsI) {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [makePaidToPerf] = useMakePaidToPerfMutation();
  const [addPayToPerfPDF] = useAddPayToPerfPDFMutation();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleShowTransactionDetails = () => {
    setIsLoading(true);
    dispatch(setOpenTransactionId(payment.transactionId));
    setIsLoading(false);
  };

  const handleMakePaidToPerf = async () => {
    try {
      setIsLoading(true);
      await makePaidToPerf(payment.transactionId);
      refetch();
      setIsLoading(false);
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Ошибка изменения статуса платежа',
          styles: 'ERROR',
        }),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadPdf = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setIsLoading(true);
      const formData = new FormData();
      formData.append('pdf', file);
      formData.append('transactionId', payment.transactionId);

      await addPayToPerfPDF(formData);
      refetch();
      dispatch(
        addNotification({
          message: 'Чек успешно загружен',
          styles: 'SUCCESS',
        }),
      );
      setIsLoading(false);
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Ошибка загрузки чека',
          styles: 'ERROR',
        }),
      );
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      setIsLoading(false);
    }
  };

  const handleDownloadPdf = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await fetch(
        `${ADMIN_SERVER_BASE}/api/downloadPdf?key=${payment.payToPerfPDF}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/pdf',
          },
          credentials: 'include',
        },
      );

      const res = await response.blob();
      if (res) {
        const url = window.URL.createObjectURL(res);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `payment_${payment.transactionId}.pdf`);
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);

        setTimeout(() => {
          window.URL.revokeObjectURL(url);
        }, 100);

        setIsLoading(false);
      } else {
        throw new Error('Invalid response data');
      }
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Ошибка загрузки чека',
          styles: 'ERROR',
        }),
      );
    } finally {
      setIsLoading(false);
    }
  }, [payment, dispatch]);

  return isLoading ? (
    <LoaderMain />
  ) : (
    <>
      <TableCell>{payment.orderId ?? ''}</TableCell>
      <TableCell>{payment.orderName ?? ''}</TableCell>
      <TableCell>
        {payment.dateOrder instanceof Date
          ? payment.dateOrder.toLocaleDateString()
          : (payment.dateOrder ?? '')}
      </TableCell>
      <TableCell>{payment.fullNamePerformer ?? ''}</TableCell>
      <TableCell>{payment.price ?? ''}</TableCell>
      <TableCell>{payment.isRated ?? ''}</TableCell>
      <TableCell>
        {PaymentStatus[payment.status as keyof typeof PaymentStatus] ??
          payment.status ??
          ''}
      </TableCell>
      <TableCell align="center">
        <Checkbox checked={Boolean(payment.paidToPerf)} disabled />
      </TableCell>
      <TableCell>
        <Tooltip title="Просмотреть данные об исполнителе">
          <IconButton
            aria-label="view"
            onClick={handleShowTransactionDetails}
            size="small"
          >
            <Visibility />
          </IconButton>
        </Tooltip>
        {!payment.paidToPerf && (
          <Tooltip title='Установить статус "Оплачено" исполнителю'>
            <IconButton
              aria-label="view"
              onClick={handleMakePaidToPerf}
              size="small"
            >
              <CheckCircle />
            </IconButton>
          </Tooltip>
        )}
        {!payment.payToPerfPDF && (
          <Tooltip title="Загрузить чек о выплате исполнителю">
            <>
              <input
                type="file"
                accept=".pdf"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleUploadPdf}
              />
              <IconButton
                aria-label="upload"
                onClick={() => fileInputRef.current?.click()}
                size="small"
              >
                <UploadFile />
              </IconButton>
            </>
          </Tooltip>
        )}
        {payment.payToPerfPDF && (
          <Tooltip title="Скачать чек о выплате исполнителю">
            <IconButton
              aria-label="view"
              onClick={handleDownloadPdf}
              size="small"
            >
              <Download />
            </IconButton>
          </Tooltip>
        )}
      </TableCell>
    </>
  );
}

export default PaymentRow;
