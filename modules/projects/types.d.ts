export namespace ProjectType {
  type Data = {
    id: number;
    projectName: string;
    mainPhoto: string;
    description?: string;
    photos?: string[];
  };

  type List = {
    projects: Data[];
    totalElements: number;
  };
}
