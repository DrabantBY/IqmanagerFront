export namespace AdminCategoryType {
  type Data = {
    id: number;
    idParent: number;
    serialNumber: number;
    itsEnd: boolean;
    hidden: boolean;
    addition: string;
    image: string | null;
    blurImage: string | null;
    metaTitle: string | null;
    metaDescription: string | null;
    categoryNames: string;
    title: string | null;
    history: string | null;
    template: string | null;
  };
}
