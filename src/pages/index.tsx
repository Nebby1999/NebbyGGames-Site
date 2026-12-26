import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Homepage from "@site/src/pages/Homepage/homepage.mdx";
import DivCarousel from "@site/src/components/DivCarousel"
import carouselData from "@site/src/pages/Homepage/DivCarouselData.json";

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        {
          <div className={styles.buttons}>
            <Link
              className="button button--secondary button--lg"
              to="/docs/portfolio">
              Portfolio
            </Link>
            <Link
              className="button button--secondary button--lg"
              to="/docs/Resume/">
              Resume
            </Link>
            <Link
              className="button button--secondary button--lg"
              to="/ContactMe">
              Contact Me
            </Link>
          </div>
        }
      </div>
    </header>
  );
}

function HomepageContent()
{
  const portraitUrl = useBaseUrl('/img/NebbyGuerrero.jpg');
  return(
      <main>
        <div className={styles.aboutMe}>
          <div>
            <Homepage/>
          </div>
          <img src={portraitUrl} className={styles.portrait}/>
        </div>
        <div className={styles.shippedTitles}>
          <h1>Shipped Titles</h1>
          <DivCarousel data={carouselData.data}></DivCarousel>
        </div>
      </main>
  )
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="">
      <HomepageHeader/>
      <HomepageContent/>
    </Layout>
  );
}
