import { ADMIN_SERVER_BASE } from "consts/url";

export const answerWord = (n: number) => {
  const mod10 = n % 10;
  const mod100 = n % 100;

  if (mod10 === 1 && mod100 !== 11)      return 'вариант ответа'; 
  if (mod10 >= 2 && mod10 <= 4 )      return 'варианта ответа';
  return 'вариантов ответа';                                     
};

export const getPreviewUrl = (key?: unknown) =>
  typeof key === 'string' && key.length
    ? `${ADMIN_SERVER_BASE}/api/downloadImage?key=${key}`
    : null;

export const collectErrors = (node: unknown): string[] => {
  if (!node) return [];
  if (typeof node === 'string') return [node];
  if (Array.isArray(node))        return node.flatMap(collectErrors);
  if (typeof node === 'object')   return Object.values(node).flatMap(collectErrors);
  return [];
};
