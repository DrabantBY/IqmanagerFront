import { useRouter } from 'next/router';

interface Props {
  description: string;
}

const TranslatableDescription = ({ description }: Props) => {
  const router = useRouter();

  return (
    <div className="flex self-start w-full h-auto flex-col gap-y-6">
      <div className="relative w-fit h-auto flex items-baseline">
        <h2 className="subheader font-medium mr-4">Описание</h2>
      </div>
      <p className="text-justify h-auto w-auto">{description}</p>
    </div>
  );
};

export default TranslatableDescription;
