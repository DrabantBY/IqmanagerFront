export const parseIframeSrc = (url: string) => {
  if (url.startsWith('https://www.youtube.com'))
    return url.replace('watch?v=', 'embed/');

  if (url.startsWith('https://youtu.be'))
    return url.replace('youtu.be', 'www.youtube.com/embed');

  if (url.startsWith('https://rutube.ru'))
    return url.replace('video', 'play/embed');

  if (url.startsWith('https://vkvideo.ru')) {
    const [oid, id] = url.match(/-?\d+/g) ?? [];
    return `https://vk.com/video_ext.php?oid=${oid}&id=${id}`;
  }

  return url;
};
