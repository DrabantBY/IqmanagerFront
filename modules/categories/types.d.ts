export namespace CategoriesType {
  type Data = {
    id: number;
    idParent: number;
    serialNumber: number;
    itsEnd: boolean;
    hidden: boolean;
    image: string;
    categoryNames: string;
    metaTitle: string | null;
    metaDescription: string | null;
    blurImage: string | null;
    history: [string, string][] | null;
    title: string | null;
  };

  type Category = {
    currentCategory: Data;
    subCategories: Data[];
  };
}
