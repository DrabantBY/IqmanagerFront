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

  type Country = {
    id: number;
    country: string;
  };

  type Region = {
    id: number;
    region: string;
    country_id: number;
  };

  type City = {
    id: number;
    city: string;
    region: number;
  };
}

export namespace BitrixType {
  type Body = Partial<{
    name: string;
    phone: string;
    email: string;
    comments: string;
  }>;

  type Data = {
    result: number;
    time: {
      start: number;
      finish: number;
      duration: number;
      processing: number;
      date_start: string;
      date_finish: string;
      operating_reset_at: number;
      operating: number;
    };
  };
}
