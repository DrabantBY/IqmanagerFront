import Link from 'next/link';

interface LinkItem {
  title: string;
  path: string;
}

const FirstColumn = () => {
  const links: LinkItem[] = [
    { path: '/categories', title: 'каталог' },
    { path: '/project-history', title: 'о нас' },
    { path: '/requisites', title: 'реквизиты' },
    { path: '/partners', title: 'партнеры' },
    { path: '/clients', title: 'клиенты' },
    { path: '/privacy-policy', title: 'политика конфиденциальности' },
    { path: '/contract-template/', title: 'договор с заказчиком' },
  ];

  return (
    <div className="flex flex-col gap-2 text-white">
      {links.map((link) => (
        <Link
          key={link.title}
          href={link.path}
          className="transition-colors hover:underline"
        >
          {link.title}
        </Link>
      ))}
    </div>
  );
};

export default FirstColumn;
