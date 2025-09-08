export namespace BreadcrumbsType {
  type Item = [string, string];

  type Data = {
    title: string;
    path: string;
    links: { label: string; href: string }[];
  };
}

export namespace CommonType {
  type InputMode =
    | 'search'
    | 'text'
    | 'url'
    | 'none'
    | 'email'
    | 'tel'
    | 'numeric'
    | 'decimal';

  type Alert = {
    message: string;
    type: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS';
    delay: number;
  };
}
