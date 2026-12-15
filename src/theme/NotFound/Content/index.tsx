import React, {type ReactNode} from 'react';
import MarkdownContent from '@site/src/theme/NotFound/MarkdownContent.mdx';
import styles from '../index.module.css';

export default function NotFoundContent(): ReactNode {
  return (
    <main className={styles.container}>
      <h1 className={styles.header}>404 - Not Found!</h1>
      <img
        src="/img/NebbyDizzy.png"
        className={styles.image}
        alt="Nebby looking dizzy"
      />
      <MarkdownContent />
    </main>
  );
}
