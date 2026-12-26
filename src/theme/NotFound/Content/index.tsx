import React, {type ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import MarkdownContent from '@site/src/theme/NotFound/MarkdownContent.mdx';
import styles from '../index.module.css';

export default function NotFoundContent(): ReactNode {
  const dizzyUrl = useBaseUrl('/img/NebbyDizzy.png');
  return (
    <main className={styles.container}>
      <h1 className={styles.header}>404 - Not Found!</h1>
      <img
        src={dizzyUrl}
        className={styles.image}
        alt="Art made by Wondapon"
      />
      <MarkdownContent />
    </main>
  );
}
