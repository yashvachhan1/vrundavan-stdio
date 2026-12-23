import { Fragment, type ReactNode } from 'react';

/** Repeats its children, for strips that scroll without an end. */
export function Repeat({ times, children }: { times: number; children: ReactNode }) {
  return Array.from({ length: times }, (_, i) => <Fragment key={i}>{children}</Fragment>);
}
