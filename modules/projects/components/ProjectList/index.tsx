import type { ProjectType } from '@projects/types';

import Link from 'next/link';
import { Picture } from '@common/ui';

import styles from './styles.module.scss';

type ProjectListProps = {
  projects: ProjectType.Data[];
};

export const ProjectList = ({ projects }: ProjectListProps) => {
  return (
    <ul className={styles.projectList}>
      {projects.map(({ id, projectName, mainPhoto }) => (
        <li key={id}>
          <Link href={`/projects/${id}`}>
            <Picture
              classFigure={styles.projectFigure}
              classImage={styles.projectImage}
              src={mainPhoto}
              alt="project picture"
              sizes="(min-width: 750px) 1200px, 350px"
            />
            {projectName}
          </Link>
        </li>
      ))}
    </ul>
  );
};
