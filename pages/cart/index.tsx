import Head from 'next/head';

import { PostCard } from '@common/components';

import { CartAction } from '@cart/components';
import { usePostsCartState } from '@cart/hooks';

import styles from './page.module.scss';

const CartPage = () => {
  const { posts, deletePost, deleteCart } = usePostsCartState();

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
          {posts.length > 0 ? (
            <>
              <div className={styles.cartHeader}>
                <h1 className={styles.cartTitle} data-count={posts.length}>
                  Корзина
                </h1>
                <button
                  className={styles.cartClear}
                  type="button"
                  onClick={deleteCart}
                >
                  Очистить корзину
                </button>
              </div>

              <ul className={styles.cartList}>
                {posts.map((post) => (
                  <PostCard key={post.id} post={post}>
                    <CartAction postId={post.id} deletePost={deletePost} />
                  </PostCard>
                ))}
              </ul>
            </>
          ) : (
            <h2 className={styles.cartMessage}>Ваша корзина пуста</h2>
          )}
        </div>
      </section>
    </>
  );
};

export default CartPage;
