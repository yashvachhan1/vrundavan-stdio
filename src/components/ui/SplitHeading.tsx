import { Fragment } from 'react';

/** Section heading whose words rise one after another. Screen readers get the plain text. */
export function SplitHeading({ text }: { text: string }) {
  return (
    <h2 className="hd" data-r="" aria-label={text}>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ '--i': i }}>{word}</span>
          </span>{' '}
        </Fragment>
      ))}
    </h2>
  );
}
