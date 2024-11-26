import { AppState } from '../../store';
import { useSelector } from 'react-redux';

type Selector<T> = (state: AppState) => T;
type BuildSelectors<T> = [() => T, Selector<T>];
export const buildSelectors = <T>(selector: Selector<T>): BuildSelectors<T> => {
  const useSelectorHook = () => {
    return useSelector(selector);
  };
  return [useSelectorHook, selector];
};
