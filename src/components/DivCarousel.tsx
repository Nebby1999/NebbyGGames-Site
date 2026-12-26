import React from "react";
import Slider from "react-slick";
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import styles from './DivCarousel.module.css';

type DivCarouselProps =
{
    data: DivCarouselJsonType[];
}

type DivCarouselJsonType =
{
    title: string;
    imgSource: string;
    markdownSource: string;
    hyperlink: string;
}

type MarkdownModule = {
    default: React.ComponentType<unknown>;
};

type MarkdownContext = {
    (request: string): Promise<MarkdownModule>;
    keys(): string[];
};

const markdownContext = (require as NodeJS.Require & {
    context: (
        directory: string,
        recursive: boolean,
        filter: RegExp,
        mode: 'lazy'
    ) => MarkdownContext;
}).context('../pages', true, /\.mdx$/, 'lazy');

const markdownComponentCache = new Map<
    string,
    React.LazyExoticComponent<React.ComponentType<unknown>>
>();

function getMarkdownComponent(source: string)
{
    const cachedComponent = markdownComponentCache.get(source);
    if (cachedComponent)
    {
        return cachedComponent;
    }

    const modulePath = markdownContext.keys().find((path) =>
        source.endsWith(path.slice(1))
    );
    if (!modulePath)
    {
        throw new Error(`Carousel Markdown file not found: ${source}`);
    }

    const component = React.lazy(
        () => markdownContext(modulePath)
    );
    markdownComponentCache.set(source, component);
    return component;
}

function MarkdownDescription({ source }: { source: string })
{
    const Markdown = getMarkdownComponent(source);

    return (
        <React.Suspense fallback={<p>Loading description...</p>}>
            <Markdown />
        </React.Suspense>
    );
}

export default function DivCaroussel({
    data,
}: DivCarouselProps)
{
    const resolveImageUrl = useBaseUrl;
    const settings = {
        dots: true,
        dotsClass: `slick-dots ${styles.dots}`,
        customPaging: () => (
            <button className={styles.dotButton} type="button" />
        ),
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
    };

    return(
        <div className={styles.main}>
            <div className={styles.slider}>
                <Slider {...settings}>
                {
                    data.map((item) => 
                    (
                        <div key={item.title}>
                            <article className={styles.card}>
                                <h2 className={styles.title}>{item.title}</h2>
                                <div className={styles.text}>
                                    <MarkdownDescription source={item.markdownSource} />
                                </div>
                                <img className={styles.image} src={resolveImageUrl(item.imgSource)} alt={item.title}/>
                                <Link className={`button button--secondary button--lg ${styles.readMoreLink}`} to={"docs/ProjectWriteup/" + item.hyperlink}>Read More</Link>
                            </article>
                        </div>
                    ))
                }
                </Slider>
            </div>
        </div>
    )
}