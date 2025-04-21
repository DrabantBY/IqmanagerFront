type Digit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

//TODO доделать, чтоб корректно работал
type FlatRecord<Obj extends Record<string | number | symbol, unknown>> = {
  [Key in keyof Obj as Obj[Key] extends Record<string, unknown>
    ? keyof Obj[Key]
    : Key]: Obj[Key] extends Record<string, unknown>
    ? FlatRecord<Obj[Key]>
    : Obj[Key];
};

declare module '*.svg' {
  import { FC, SVGProps } from 'react';
  const content: FC<SVGProps<SVGElement>>;
  export default content;
}
