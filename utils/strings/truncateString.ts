export default function truncateString(s: string, len: number) {
  let res = s.slice(0, len);
  return s.length >= len ? `${res.trim()}...` : res;
}
