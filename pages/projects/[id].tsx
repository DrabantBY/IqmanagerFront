import type {
  GetStaticPaths,
  GetStaticProps,
  InferGetStaticPropsType,
} from 'next';

import type { ProjectType } from '@projects/types';

import Head from 'next/head';

import { ProjectDescription } from '@projects/components';
import { ProjectService } from '@projects/services';

type ProjectPageProps = {
  project: ProjectType.Data;
};

export const getStaticPaths = (async () => {
  const { projects } = await ProjectService.loadList();

  return {
    paths: projects.map(({ id }) => ({ params: { id: `${id}` } })),
    fallback: false,
  };
}) satisfies GetStaticPaths;

export const getStaticProps = (async ({ params }) => {
  const project = await ProjectService.loadOne(params?.id as string);

  return {
    props: {
      project,
    },
  };
}) satisfies GetStaticProps<ProjectPageProps>;

const ProjectPage = ({
  project,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <>
      <Head>
        <title>{`${project.projectName} | IQ Manager`}</title>
        <meta
          name="description"
          content={`Детальное описание мероприятия ${project.projectName}`}
        />
      </Head>

      <section>
        <h1 className="pageTitle">{project.projectName}</h1>
        <ProjectDescription project={project} />
      </section>
    </>
  );
};

export default ProjectPage;
