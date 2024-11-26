// pages/server-sitemap.xml/index.tsx

import { getServerSideSitemap, ISitemapField } from "next-sitemap";
import { GetServerSideProps } from "next";
import { Category } from "../../store/Categories/categoriesSlice";

// Default export to prevent next.js errors
export default function Sitemap() {
  <></>;
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const allCategories: Category[] = await fetchAllCats();
  const catUrls = await getCategoriesWithCatsWithin(allCategories);
  const postsListUrls = await getPostsLists(allCategories);
  const individualPosts: string[] = await getSinglePostsList();

  const allUrls = [...catUrls, ...postsListUrls, ...individualPosts];
  const fields: ISitemapField[] = allUrls.map((url) => {
    return {
      loc: url,
      lastmod: new Date().toISOString(),
      changefreq: "daily",
      priority: 0.7,
    };
  });

  return getServerSideSitemap(ctx, fields);
};

const getSinglePostsList = async () => {
  const list: string[] = [];
  let allIds: number[] = [];

  const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_BASE}/api/allPostIds`);
  try {
    allIds = await res.json();
  } catch (error) {
    console.log(error);
  }
  allIds.forEach((id) => {
    list.push(`${process.env.SITE_URL}/post/${id}`);
  });
  return list;
};

const fetchAllCats = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/allCategory?lg=ru`
  );
  let parsedRes: Category[] = [];
  try {
    parsedRes = await res.json();
  } catch (error) {
    console.log(error);
  }

  return parsedRes;
};

const getCategoriesWithCatsWithin = async (cats: Category[]) => {
  const parentalCatsIds = cats
    .filter((cat) => cat.itsEnd === false)
    .map((item) => item.id);
  return parentalCatsIds.map(
    (id) => `${process.env.SITE_URL}/categories/${id}?lg=ru`
  );
};

const getPostsLists = async (cats: Category[]) => {
  const parentalCatsIds = cats
    .filter((cat) => cat.itsEnd === true)
    .map((item) => item.id);
  const set = new Set<string>();
  const getLinks = async () => {
    await Promise.all(
      parentalCatsIds.map(async (id) => {
        let numPosts = 0;
        const postsPerPage = 16;
        const numRes = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_BASE}/api/getQuantityPosts?id=${id}&lang=ru&c=Россия&r=Москва и Московская обл.`
        );
        try {
          numPosts = parseInt(await numRes.text());
        } catch (error) {
          console.log(error);
          return [`${process.env.SITE_URL}/posts/${id}/0`];
        }
        const numPages = Math.ceil(numPosts / postsPerPage);
        for (let i = 0; i < numPages; i++) {
          const url = `${process.env.SITE_URL}/posts/${id}/${i}`;
          set.add(url);
        }
      })
    );
  };

  await getLinks();
  const links: string[] = [];
  set.forEach((i) => links.push(i));
  return links;
};
