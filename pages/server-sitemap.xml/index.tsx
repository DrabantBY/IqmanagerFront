import { getServerSideSitemapLegacy, ISitemapField } from 'next-sitemap';
import type { CategoriesType } from '@categories/types';
import { CLIENT_SERVER_BASE } from '../../consts/url';

export const getServerSideProps = async (ctx) => {
  const allCategories: CategoriesType.Menu[] = await fetchAllCats();
  const catUrls = await getCategoriesWithCatsWithin(allCategories);
  const postsListUrls = await getPostsLists(allCategories);
  const individualPosts: string[] = await getSinglePostsList();

  const allUrls = [...catUrls, ...postsListUrls, ...individualPosts];
  const fields: ISitemapField[] = allUrls.map((url) => ({
    loc: url,
    lastmod: new Date().toISOString(),
    changefreq: 'daily',
    priority: 0.7,
  }));

  return getServerSideSitemapLegacy(ctx, fields);
};

export default function Sitemap() {
  return null;
}

const getSinglePostsList = async () => {
  const list: string[] = [];
  let allIds: number[] = [];

  const res = await fetch(`${CLIENT_SERVER_BASE}/api/allPostIds`);
  try {
    allIds = await res.json();
  } catch (error) {
    console.log(error);
  }
  allIds.forEach((id) => {
    list.push(`${process.env.NEXT_PUBLIC_SITE_URL}/post/${id}`);
  });
  return list;
};

const fetchAllCats = async () => {
  const res = await fetch(`${CLIENT_SERVER_BASE}/api/allCategory?lg=ru`);
  let parsedRes: CategoriesType.Menu[] = [];
  try {
    parsedRes = await res.json();
  } catch (error) {
    console.log(error);
  }

  return parsedRes;
};

const getCategoriesWithCatsWithin = async (cats: CategoriesType.Menu[]) => {
  const parentalCatsIds = cats
    .filter((cat) => !cat.itsEnd)
    .map((item) => item.id);
  return parentalCatsIds.map(
    (id) => `${process.env.NEXT_PUBLIC_SITE_URL}/categories/${id}?lg=ru`,
  );
};

const getPostsLists = async (cats: CategoriesType.Menu[]) => {
  const parentalCatsIds = cats
    .filter((cat) => cat.itsEnd)
    .map((item) => item.id);
  const set = new Set<string>();
  const getLinks = async () => {
    await Promise.all(
      parentalCatsIds.map(async (id) => {
        let numPosts = 0;
        const postsPerPage = 16;
        const numRes = await fetch(
          `${CLIENT_SERVER_BASE}/api/getQuantityPosts?id=${id}&lang=ru&c=Россия&r=Москва и Московская обл.`,
        );
        try {
          numPosts = parseInt(await numRes.text());
        } catch (error) {
          console.log(error);
          return [`${process.env.NEXT_PUBLIC_SITE_URL}/posts/${id}/0`];
        }
        const numPages = Math.ceil(numPosts / postsPerPage);
        for (let i = 0; i < numPages; i++) {
          const url = `${process.env.NEXT_PUBLIC_SITE_URL}/posts/${id}/${i}`;
          set.add(url);
        }
      }),
    );
  };

  await getLinks();
  const links: string[] = [];
  set.forEach((i) => links.push(i));
  return links;
};
