import type { CommonType } from '@common/types';

import { useEffect, useState } from 'react';

import { selectCartIds } from '@common/redux';
import { ProposalList } from '@common/components';

import { CartService } from '@cart/services';

import { useAppSelector } from 'store/store';

export const CartProposal = () => {
  const ids = useAppSelector(selectCartIds);
  const [proposals, setProposals] = useState<CommonType.Proposal[]>([]);

  useEffect(() => {
    if (ids.length === 0) return;
    CartService.loadProposal(ids).then(setProposals).catch(console.error);
  }, [ids]);

  return ids.length === 0 ? null : <ProposalList proposals={proposals} />;
};
