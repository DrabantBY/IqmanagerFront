import { divideTextList } from '@common/utils';

interface Props {
  description: string;
}

const TranslatableDescription = ({ description }: Props) => {
  console.log(divideTextList(description));
  return (
    <div className="flex self-start w-full h-auto flex-col gap-y-6">
      <div className="relative w-fit h-auto flex items-baseline">
        <h2 className="subheader font-medium mr-4">Описание</h2>
      </div>
      <ul className="text-balance h-auto w-auto">
        {divideTextList(description).map((chunk, i) => (
          <li key={i}>{chunk}</li>
        ))}
      </ul>
    </div>
  );
};

export default TranslatableDescription;
