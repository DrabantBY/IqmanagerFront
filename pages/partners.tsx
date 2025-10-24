import Head from 'next/head';
import { PARTNERS } from 'consts/partners';
import { LogosGrid } from 'components/UI/LogosGrid/LogosGrid';

const Partners = () => {
  return (
    <>
      <Head>
        <title>Наши партнёры | IQ Manager</title>
        <meta
          name="description"
          content="Организация праздников и мероприятий в Москве с регионах. Вы можете сами собрать и организовать мероприятие. Мы предоставляем постоянно обновляющуюся базу артистов и услуг, а также возможность бесплатно разместить свое объявление"
        />
      </Head>
      <div className="animate-fadein my-[40px]">
        <LogosGrid
          title="Наши партнеры"
          data={PARTNERS}
          cardsAmount={12}
          isLinkActive={true}
        />
      </div>
    </>
  );
};

export default Partners;
