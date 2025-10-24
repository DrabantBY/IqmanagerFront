import Head from 'next/head';
import { LogosGrid } from 'components/UI/LogosGrid/LogosGrid';
import { CLIENTS } from 'consts/clients';

const Clients = () => {
  return (
    <>
      <Head>
        <title>Наши клиенты | IQ Manager</title>
        <meta
          name="description"
          content="Клиенты компании IQmanager по организации праздников под ключ."
        />
      </Head>

      <div className="animate-fadein my-[40px]">
        <LogosGrid title="Наши клиенты" data={CLIENTS} />
      </div>
    </>
  );
};

export default Clients;
