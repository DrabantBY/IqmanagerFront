import type { CommonType } from '@common/types';

import { useEffect, useState } from 'react';

import { ProposalList } from '@common/components';
import { getLocalStorage } from '@common/utils';

import { CartService } from '@cart/services';

export const CartProposal = () => {
  const [proposals, setProposals] = useState<CommonType.Proposal[]>([]);

  useEffect(() => {
    const ids = getLocalStorage<Array<string | number>>('cartIds', []);
    if (ids.length === 0) return;
    CartService.loadProposal(ids).then(setProposals).catch(console.error);
  }, []);

  return <ProposalList proposals={proposals} />;
};
