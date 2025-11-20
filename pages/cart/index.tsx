import Head from 'next/head';
import dynamic from 'next/dynamic';

import { CartList } from '@cart/components';

const CartProposalNoSSR = dynamic(
  () => import('@cart/components').then(({ CartProposal }) => CartProposal),
  { ssr: false },
);

const CartPage = () => {
  return (
    <>
      <Head>
        <title>Корзина | IQ Manager</title>
        <meta
          name="description"
          content="список объявлений, помещенных в корзину"
        />
      </Head>
      <section>
        <div className="__container">
          <CartList />
        </div>
      </section>
      <CartProposalNoSSR />
    </>
  );
};

export default CartPage;
