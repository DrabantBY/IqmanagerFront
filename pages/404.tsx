import ErrorContainer from '../components/UI/Errors/ErrorContainer';
import CogIcon from 'public/assets/svg/cog.svg';
import Head from 'next/head';
import Button from '../components/UI/Buttons/Button';
import { useRouter } from 'next/router';

const Custom404 = () => {
  const { push } = useRouter();
  return (
    <>
      <Head>
        <title>404 - Страница не найдена :(</title>
        <meta name="description" />
      </Head>
      <ErrorContainer
        title="404 - Страница не найдена :("
        icon={<CogIcon width={128} height={128} />}
        button={
          <Button
            onClick={() => {
              push('/');
            }}
            type="button"
            style="FANCY"
            title="На главную"
          ></Button>
        }
      ></ErrorContainer>
    </>
  );
};

export default Custom404;
