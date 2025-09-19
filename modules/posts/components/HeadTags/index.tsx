import { DEFAULT_PAGE, DEFAULT_QUANTITY } from '@common/const';

const POSTS_URL = `${process.env.NEXT_PUBLIC_BASE_URL}/posts`;

type HeadTagsProps = {
  id: string | number;
  page: number;
  size: number;
};

export const HeadTags = ({ id, page, size }: HeadTagsProps) => {
  const total = Math.ceil(size / DEFAULT_QUANTITY) - 1;
  const first = `${POSTS_URL}?id=${id}`;
  const canonical = `${POSTS_URL}?id=${id}${page ? `&p=${page}` : ''}`;
  const next = `${POSTS_URL}?id=${id}&p=${page + 1}`;
  const prev = `${POSTS_URL}?id=${id}${page === 1 ? '' : `&p=${page - 1}`}`;
  const last = `${POSTS_URL}?id=${id}&p=${total}`;

  return (
    <>
      <link rel="first" href={first} />
      {page === DEFAULT_PAGE ? null : <link rel="prev" href={prev} />}
      <link rel="canonical" href={canonical} />
      {page === total ? null : <link rel="next" href={next} />}
      {page === total ? null : <link rel="last" href={last} />}
    </>
  );
};
