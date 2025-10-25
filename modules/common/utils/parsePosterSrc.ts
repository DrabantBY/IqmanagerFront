export const parsePosterSrc = (url: string) => {
  if (url.startsWith('https://www.youtube.com'))
    return (
      url.replace(
        'https://www.youtube.com/watch?v=',
        'https://img.youtube.com/vi/',
      ) + '/default.jpg'
    );

  if (url.startsWith('https://youtu.be'))
    return (
      url.replace('https://youtu.be', 'https://img.youtube.com/vi') +
      '/default.jpg'
    );

  if (url.startsWith('https://rutube.ru'))
    return url.replace('video', 'api/video') + '/thumbnail?redirect=1';

  return 'null';
};
