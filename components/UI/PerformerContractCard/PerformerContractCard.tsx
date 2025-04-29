import { useCallback } from 'react';
import { PERFORMER_SERVER_BASE } from '../../../consts/url';
import { addNotification } from '../../../store/Notifications/notificationsSlice';
import { SignedContract } from '../../Modal/PerformerData/model/types/ContractFormSchema';
import { dateParser } from '../../Modal/PerformerData/model/utils/dateParser';
import { BackOficceDataCard } from '../BackOfficeDataCard/BackOficceDataCard';
import Button from '../Buttons/Button';
import { useAppDispatch } from '../../../store/store';

interface Props {
  contract: SignedContract;
}

const PerformerContractCard = ({ contract }: Props) => {
  const dispatch = useAppDispatch();

  const onDownloadPDF = useCallback(async () => {
    try {
      const response = await fetch(
        `${PERFORMER_SERVER_BASE}/api/downloadPdf?key=${contract.path}`,
        {
          method: 'GET',
          headers: {
            'Content-Type':
              'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          },
          credentials: 'include',
        },
      );
      console.log(contract.path.split('.')[1]);
      const res = await response.blob();
      if (res) {
        const url = window.URL.createObjectURL(res);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `contract_${contract.id}.docx`);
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

  const contractData = [
    // {
    //   title: 'Формат',
    //   value: contract.activities,
    // },
    {
      title: 'Статус',
      value: contract.type,
    },
    {
      title: 'Номер и дата',
      children: (
        <p className="text">
          <span className="text">№&nbsp;{contract.id}&nbsp;от&nbsp;</span>
          <time>{dateParser(contract.dateConclusion)}</time>
        </p>
      ),
    },
    {
      title: 'Договор',
      children: (
        <Button
          key={contract.id}
          type="button"
          style="FANCY"
          title="Скачать договор"
          disabled={contract.type !== 'Оформлен'}
          onClick={onDownloadPDF}
        />
      ),
    },
  ];

  return <BackOficceDataCard data={contractData} />;
};

export default PerformerContractCard;
