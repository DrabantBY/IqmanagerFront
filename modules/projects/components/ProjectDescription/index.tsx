import type { ProjectType } from '@projects/types';

import { Picture } from '@common/ui';

import styles from './styles.module.scss';

type ProjectDescriptionProps = {
  project: ProjectType.Data;
};

export const ProjectDescription = ({ project }: ProjectDescriptionProps) => {
  return (
    <div className="__container">
      <p>{project?.description}</p>

      <ul className={styles.projectImageList}>
        {project.photos?.map((src) => (
          <li key={src}>
            <Picture
              classFigure={styles.projectFigure}
              classImage={styles.projectImage}
              src={src}
              alt="project picture"
              sizes="350px"
            />
          </li>
        ))}
      </ul>
    </div>
  );
};
