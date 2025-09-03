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

  namespace Snackbar {
    type Types = 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS';

    type Props = {
      message: string;
      destroy?: () => void;
      type?: Types;
      delay?: number;
    };
  }

  type Alert = {
    message: string;
    type: 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS';
    delay: number;
  };
}
