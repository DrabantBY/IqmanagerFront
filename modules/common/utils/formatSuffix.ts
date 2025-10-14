import { SUFFIXES } from '@common/const';

export const formatSuffix = (digit: number, word: string) =>
  `${digit} ${word}${SUFFIXES[digit % 10]}`;
