import Link from 'next/link';

interface LinkItem {
  title: string;
  path: string;
}

const FirstColumn = () => {
  const links: LinkItem[] = [
    { path: '/categories', title: 'Каталог' },
    { path: '/project-history', title: 'О нас' },
    { path: '/partners', title: 'Партнеры' },
    { path: '/clients', title: 'Клиенты' },
    { path: '/requisites', title: 'Реквизиты' },
    { path: '/privacy-policy', title: 'Политика конфиденциальности' },
    { path: '/contract-template/', title: 'Договор с заказчиком' },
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
