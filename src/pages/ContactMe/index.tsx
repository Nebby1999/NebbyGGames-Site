import React from 'react';
import Layout from '@theme/Layout';
import ContactMe from './contactme.mdx';
import styles from './index.module.css';

export default function Hello() {
  return (
    <Layout title="Contact Me" description="Contact Me Page">
        <main className={styles.contactMe}>
          <ContactMe/>
        </main>
    </Layout>
  );
}