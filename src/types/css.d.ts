import 'react';

declare module 'react' {
  // The design passes values to CSS through custom properties such as --i.
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined;
  }
}
