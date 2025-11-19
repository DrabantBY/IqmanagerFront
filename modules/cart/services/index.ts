import { CartApiService } from './CartApiService';

export class CartService {
  static loadList(ids: Array<string | number>) {
    return CartApiService.fetchList(ids);
  }

  static loadProposal(ids: Array<string | number>) {
    return CartApiService.fetchProposal(ids);
  }
}
