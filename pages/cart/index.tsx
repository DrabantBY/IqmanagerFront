import Head from 'next/head';
import dynamic from 'next/dynamic';

import { PostCard } from '@common/components';
import { usePostsCartState } from '@cart/hooks';

import styles from './page.module.scss';

const CartBtnNoSSR = dynamic(
  () => import('@common/components/CartBtn').then(({ CartBtn }) => CartBtn),
  {
    ssr: false,
  },
);

const CartPage = () => {
  const { posts, deletePost } = usePostsCartState();

  return (
    <>
      <Head>
        <title>Корзина | IQManager</title>
        <meta
          name="description"
          content="список объявлений, помещенных в корзину"
        />
      </Head>
      <section>
        <div className="__container">
          <ul className={styles.cartList}>
            {posts.map((post) => (
              <PostCard key={post.id} post={post}>
                <CartBtnNoSSR postId={post.id} callback={deletePost} />
              </PostCard>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default CartPage;
