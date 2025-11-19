import type { CommonType } from '@common/types';

import { useEffect, useState } from 'react';

import { selectUserFavorites } from '@common/redux';
import { ProposalList } from '@common/components';

import { CartService } from '@cart/services';

import { useAppSelector } from 'store/store';

export const FavoriteProposal = () => {
  const favorites = useAppSelector(selectUserFavorites)!;
  const [proposals, setProposals] = useState<CommonType.Proposal[]>([]);

  useEffect(() => {
    CartService.loadProposal(favorites).then(setProposals).catch(console.error);
  }, [favorites]);

  return <ProposalList proposals={proposals} />;
};
