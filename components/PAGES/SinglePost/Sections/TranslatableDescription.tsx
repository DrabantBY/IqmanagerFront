import { useTranslation } from 'next-i18next';
import { useRouter } from 'next/router';
import { useTranslate } from '../../../../hooks/useTranslate';

interface Props {
  description: string;
}

const TranslatableDescription = ({ description }: Props) => {
  const { t } = useTranslation('singlepost');
  const router = useRouter();

  const { value, DefaultButton, isLoading, toggleTranslate, shouldTranslate } =
    useTranslate(description, '', router.locale ?? 'ru');

  return (
    <div className="flex self-start w-full h-auto flex-col gap-y-6">
      <div className="relative w-fit h-auto flex items-baseline">
        <h2 className="subheader font-medium mr-4">{t('description')} </h2>
        <DefaultButton
          loading={isLoading}
          onClick={() => toggleTranslate((val) => !val)}
          shouldTranslate={shouldTranslate}
        />
      </div>
      <p className="text-justify h-auto w-auto">{value}</p>
    </div>
  );
};

export default TranslatableDescription;
