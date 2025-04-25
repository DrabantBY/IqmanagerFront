import { useTranslation } from 'next-i18next';
import { useDispatch } from 'react-redux';
import { CLIENT_SERVER_BASE } from '../../../../consts/url';
import { addNotification } from '../../../../store/Notifications/notificationsSlice';
import { PDFType } from '../../../../store/Posts/postByIdSlice';
import DownloadIcon from '@mui/icons-material/Download';
import IconButton from '@mui/material/IconButton';
import { useAppDispatch } from '../../../../store/store';

interface Props {
  pdfSet: PDFType[];
}

const PDFContainer = ({ pdfSet }: Props) => {
  const { t } = useTranslation('singlepost');
  const dispatch = useAppDispatch();

  const handleDownloadClick = async (path: string, name: string) => {
    try {
      const response = await fetch(
        `${CLIENT_SERVER_BASE}/api/downloadPdf?key=${path}`,
        {
          method: 'GET',
          headers: { 'Content-Type': 'application/pdf' },
          credentials: 'include',
        },
      );

      if (!response.ok) throw new Error('Failed to download');

      const res = await response.blob();
      const url = window.URL.createObjectURL(res);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `document_${name}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (e) {
      dispatch(
        addNotification({ message: 'Ошибка загрузки файла', styles: 'ERROR' }),
      );
    }
  };

  return (
    <div>
      <h3 className="subheader font-medium mr-4">{t('documents-pdf')}</h3>
      <div className="w-full h-auto flex flex-col gap-2">
        {pdfSet.map((item, index) => (
          <div
            key={index}
            className="relative h-auto w-fit mr-4 text-iqPurple border-b border-transparent flex items-center"
          >
            <span className="mr-2 text-sm">
              {item?.name?.length > 0 ? item.name : `Document ${index + 1}`}
            </span>
            <IconButton
              onClick={() =>
                handleDownloadClick(
                  item.path,
                  item.name || `document_${index + 1}`,
                )
              }
            >
              <DownloadIcon className="text-iqPurple" />
            </IconButton>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PDFContainer;
