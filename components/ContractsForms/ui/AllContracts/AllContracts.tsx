import EmojiSadIcon from 'public/assets/svg/emoji-sad.svg';
import ErrorContainer from '../../../UI/Errors/ErrorContainer';
import { useGetAllContractsQuery } from '../../../Modal/PerformerData/model/api/contractFormApi';
import { LoaderSmall } from '../../../UI/Loaders/LoaderSmall';
import PerformerContractCard from '../../../UI/PerformerContractCard/PerformerContractCard';
import { useEffect } from 'react';

interface AllContractsProps {
  getStatusMainContract: (arg: boolean) => void;
  shouldRefetch?: boolean;
  setIsContractConfirmedByAdmin?: (arg: boolean) => void;
}

const AllContracts = (props: AllContractsProps) => {
  const {
    getStatusMainContract,
    shouldRefetch,
    setIsContractConfirmedByAdmin,
  } = props;
  const {
    data: allContracts = [],
    isLoading,
    error,
    refetch,
  } = useGetAllContractsQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  useEffect(() => {
    if (allContracts?.length > 0 && allContracts[0].type !== 'none') {
      getStatusMainContract(true);
    }
  }, [allContracts, getStatusMainContract]);

  useEffect(() => {
    if (shouldRefetch) {
      refetch();
    }
  }, [shouldRefetch, refetch]);

  useEffect(() => {
    if (
      setIsContractConfirmedByAdmin &&
      allContracts?.length > 0 &&
      allContracts?.some((contract) => contract.type === 'Оформлен')
    ) {
      setIsContractConfirmedByAdmin(true);
    }
  }, [allContracts, setIsContractConfirmedByAdmin]);

  if (error) {
    return (
      <ErrorContainer title={'Что-то пошло не так'} icon={<EmojiSadIcon />} />
    );
  }
  if (isLoading) {
    return <LoaderSmall />;
  }

  if (allContracts?.length === 0 || allContracts[0].type === 'none') {
    return (
      <div className="py-4">
        <p className="title text-center">Нет контрактов</p>
      </div>
    );
  }

  return (
    <div className="py-4">
      <h2 className="textGradient boldText mb-6">Мои контракты</h2>
      <div className="w-full flex flex-col gap-y-5">
        {allContracts?.map((contract) => {
          return (
            <PerformerContractCard key={contract.id} contract={contract} />
          );
        })}
      </div>
    </div>
  );
};

export default AllContracts;
