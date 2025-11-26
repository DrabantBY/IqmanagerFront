export namespace AdminProjectType {
  type Data = {
    id: number;
    projectName: string;
    description: string;
    mainPhoto: string;
    photos: Image[];
  };

  type Image = { id: number; imagePath: string };
}
