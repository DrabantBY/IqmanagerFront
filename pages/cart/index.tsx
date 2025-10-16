import Head from 'next/head';

import { PostCard, CartSwitch } from '@common/components';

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
              <button
                className={styles.cartClear}
                type="button"
                onClick={deleteCart}
              >
                очистить корзину
              </button>
              <ul className={styles.cartList}>
                {posts.map((post) => (
                  <PostCard key={post.id} post={post}>
                    <CartSwitch postId={post.id} callback={deletePost} />
                    <CartAction postId={post.id} />
                  </PostCard>
                ))}
              </ul>
            </>
          ) : (
            <h2 className={styles.cartTitle}>Ваша корзина пуста</h2>
          )}
        </div>
      </section>
    </>
  );
};

export default CartPage;
