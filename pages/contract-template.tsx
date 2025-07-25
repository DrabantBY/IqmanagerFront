import { DocumentDownloadIcon } from '@heroicons/react/outline';
import fs from 'fs';
import Head from 'next/head';
import React from 'react';
import PageHeader from '../components/UI/PageHeader';
import ClientContractsContainer from '../components/PAGES/ClientContracts/ClientContractsContainer';

const ContractTemplate = (props: {
  markdownAgent: string;
  markdownRent: string;
}) => {
  const documents = [
    {
      name: 'Договор аренды',
      link: '/assets/documentsWebsite/Агентский_Договор_пуб_аферта.doc',
    },
    {
      name: 'Агентский договор',
      link: '/assets/documentsWebsite/Договор_аренды_недвижимости_iqmanager.docx',
    },
  ];
  return (
    <>
      <Head>
        <title>Договор с заказчиком | IQManager</title>
        <meta
          name="description"
          content="Договор с заказчиком компании IQmanager. Подробные условия с приложениями для заказчиков."
        />
      </Head>
      <div className="animate-fadein">
        <PageHeader title="Договор с заказчиком" />
        <section className="lg:pb-[189px] md:pb-[109px] sm:pb-[48px]">
          <div className="contract-template__container">
            <ClientContractsContainer
              markdownAgent={props.markdownAgent}
              markdownRent={props.markdownRent}
            />
            <div className="mt-6 py-4 p-2 flex gap-x-10 flex-wrap">
              {documents.map((doc, index) => (
                <a
                  href={doc.link}
                  target="_blanc"
                  rel="noreferrer"
                  key={`document-${index}`}
                  className="flex flex-col p-3 gap-y-2 items-center transition-colors bg-iqDarkGradientColor rounded-iqM hover:bg-iqGradientColor cursor-pointer group"
                >
                  <DocumentDownloadIcon className="h-8 w-8 mb-2 transition-colors text-white" />
                  <span className="smallText text-center group-hover:text-white transition-colors">
                    {doc.name}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default ContractTemplate;

export const getStaticProps = async ({ locale = 'ru' }) => {
  let markdownAgent;
  let markdownRent;

  try {
    markdownAgent = fs.readFileSync(
      `${process.cwd()}/public/locales/${locale}/markdown/contract-template/contract-template-agent.mdx`,
      'utf-8',
    );
    markdownRent = fs.readFileSync(
      `${process.cwd()}/public/locales/${locale}/markdown/contract-template/contract-template-rent.mdx`,
      'utf-8',
    );
  } catch (error) {
    markdownAgent = '';
    markdownRent = '';
  }
  return {
    props: {
      markdownAgent: JSON.stringify(markdownAgent),
      markdownRent: JSON.stringify(markdownRent),
    },
  };
};
