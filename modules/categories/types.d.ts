export namespace CategoriesType {
  type Base = {
    id: number;
    idParent: number;
    itsEnd: boolean;
    image: string;
    categoryNames: string;
    blurImage: string | null;
    hidden: boolean;
    history: string | null;
  };

  type Menu = Base & {
    serialNumber: number;
    title: string | null;
  };

  type Popular = Base & {
    template: string | null;
  };
}
