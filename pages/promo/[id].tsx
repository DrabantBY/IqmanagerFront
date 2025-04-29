import { GetServerSideProps, GetStaticProps } from 'next';
import { useRouter } from 'next/router';
import React, { useCallback } from 'react';
import { CLIENT_SERVER_BASE } from '../../consts/url';
import { LoaderMain } from '../../components/UI/Loaders/LoaderMain';
import Head from 'next/head';
import PageHeader from '../../components/UI/PageHeader';
import { Box, IconButton } from '@mui/material';
import Download from '@mui/icons-material/Download';
import { addNotification } from '../../store/Notifications/notificationsSlice';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useAppDispatch } from '../../store/store';

const PromoPage: React.FC<PromoPageProps> = ({ promo }) => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const formatDate = useCallback((dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  }, []);

  const handleDownloadClick = useCallback(async () => {
    if (!promo) return;
    try {
      const response = await fetch(
        `${CLIENT_SERVER_BASE}/api/downloadPdf?key=${promo.rules}`,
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
      link.setAttribute('download', `rules_to_promo_${promo.id}.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (e) {
      dispatch(
        addNotification({
          message: 'Ошибка загрузки правил акции',
          styles: 'ERROR',
        }),
      );
    }
  }, [promo, dispatch]);

  if (router.isFallback || !promo) {
    return <LoaderMain />;
  }

  return (
    <>
      <Head>
        <title>IQmanager Промо акция</title>
      </Head>
      <div className="animate-fadein">
        <PageHeader title={promo.name}></PageHeader>
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="mx-10">
            <div className="flex justify-between items-center">
              <p className="boldText">
                Срок акции:
                <span className="text">
                  {' '}
                  до{' '}
                  {promo.date
                    ? new Date(formatDate(promo.date)).toLocaleDateString()
                    : ''}
                </span>
              </p>
              <p className="boldText">
                Статус:{' '}
                <span className={`text`}>
                  {PromoStatusEnum[promo.status] ?? ''}
                </span>
              </p>
            </div>

            {promo.imagesSet && promo.imagesSet.length > 0 && (
              <div className="flex flex-col gap-5 my-10 justify-center items-center">
                {promo.imagesSet.map((image, index) => (
                  <img
                    className="w-full rounded-md"
                    key={index}
                    src={`${CLIENT_SERVER_BASE}/api/downloadImage?key=${image.path}`}
                    alt={`Promo Image ${image.path}`}
                  />
                ))}
              </div>
            )}

            {promo.rules && (
              <div className="flex gap-3 items-center justify-center">
                <h3 className="text">Правила акции:</h3>
                <Box display="flex" alignItems="center">
                  <IconButton
                    aria-label="download"
                    onClick={handleDownloadClick}
                    size="small"
                  >
                    <Download />
                  </IconButton>
                </Box>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export default PromoPage;

export interface PromoI {
  date: string;
  id: number;
  imagesSet: PromoImageI[];
  name: string;
  rules: string;
  status: keyof PromoStatusEnum;
}

export interface PromoImageI {
  id: number;
  path: string;
}

enum PromoStatusEnum {
  ACTIVE = 'Активный',
  INACTIVE = 'Неактивный',
  IN_WORK = 'В работе',
  COMPLETED = 'Завершено',
}

interface PromoPageProps {
  promo: PromoI | null;
}

export const getServerSideProps: GetServerSideProps = async ({
  params,
  locale,
}) => {
  const { id } = params || {};

  try {
    const promo = await getPromoById(Number(id));
    const translations = await serverSideTranslations(locale as string, [
      'common',
      'header',
      'footer',
      'sidebar',
      'modals',
      'basket',
    ]);

    if (!promo) {
      return { notFound: true };
    }

    return {
      props: {
        promo,
        ...translations,
      },
    };
  } catch (error) {
    console.error('Failed to fetch promo:', error);
    return {
      props: {
        promo: null,
        ...(await serverSideTranslations(locale as string, [
          'common',
          'header',
          'footer',
          'sidebar',
          'modals',
          'basket',
        ])),
      },
    };
  }
};

export async function getPromoById(id: number): Promise<PromoI | null> {
  const res = await fetch(`${CLIENT_SERVER_BASE}/api/getPromoById/${id}`);
  if (!res.ok) return null;
  return res.json();
}
