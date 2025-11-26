import type { GetStaticProps, InferGetStaticPropsType } from 'next';

import type { ProjectType } from '@projects/types';

import Head from 'next/head';

import { ProjectService } from '@projects/services';
import { ProjectList } from '@projects/components';

type ProjectsPageProps = {
  projects: ProjectType.Data[];
  total: number;
};

export const getStaticProps = (async () => {
  const { projects, totalElements } = await ProjectService.loadList();

  return {
    props: {
      projects,
      total: totalElements,
    },
  };
}) satisfies GetStaticProps<ProjectsPageProps>;

const ProjectsPage = ({
  projects,
  total,
}: InferGetStaticPropsType<typeof getStaticProps>) => {
  return (
    <>
      <Head>
        <title>Наши проекты | IQ Manager</title>
        <meta
          name="description"
          content="Список наших мероприятий, которыми мы гордимся"
        />
      </Head>

      <section>
        <h1 className="pageTitle">Наши мероприятия</h1>
        <div className="__container">
          <ProjectList projects={projects} />
        </div>
      </section>
    </>
  );
};

export default ProjectsPage;
