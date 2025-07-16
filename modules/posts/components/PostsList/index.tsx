import type { BreadcrumbsType } from '@common/types';

import { Breadcrumbs } from '@common/ui';

import { PostsType } from '@posts/types';
import { PostsItem } from '@posts/components/PostsItem';

import styles from './styles.module.scss';

type PostsListPropsType = {
  list: PostsType.List;
  breadcrumbs: BreadcrumbsType.Data;
};

export const PostsList = ({ breadcrumbs, list }: PostsListPropsType) => {
  return (
    <div>
      <Breadcrumbs
        links={[{ label: 'Все категории', href: '' }, ...breadcrumbs.links]}
      />

      <ul className={styles.postsList}>
        {list.posts.map((post) => (
          <PostsItem key={post.id} post={post} />
        ))}
      </ul>
    </div>
  );
};
