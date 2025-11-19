import Head from 'next/head';

import { CartList, CartProposal } from '@cart/components';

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

      <section>
        <div className="__container">
          <CartProposal />
        </div>
      </section>
    </>
  );
};

export default CartPage;
