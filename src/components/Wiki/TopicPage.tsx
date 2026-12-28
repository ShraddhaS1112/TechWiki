import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import CodeBlock from "@theme/CodeBlock";
import ConceptCards from "./ConceptCards";
import TopicCardGrid from "./TopicCardGrid";
import TopicSidebar from "./TopicSidebar";
import type { TopicPayload } from "./types";
import styles from "./styles.module.css";

type TopicPageProps = {
  /** Injected by plugins/wiki-topics-plugin.js for this route. */
  topic: TopicPayload;
};

/** Renders one wiki topic page. Every page on the site uses this component. */
export default function TopicPage({ topic }: TopicPageProps): ReactNode {
  const breadcrumbs = topic.trail.slice(0, -1);

  return (
    <Layout title={topic.title} description={topic.summary}>
      <div className={styles.layout}>
        <TopicSidebar />

        <main className={styles.content}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumbs">
            <Link to="/">Home</Link>
            {breadcrumbs.map((crumb) => (
              <span key={crumb.href}>
                <span className={styles.breadcrumbSeparator}> / </span>
                <Link to={crumb.href}>{crumb.title}</Link>
              </span>
            ))}
            <span className={styles.breadcrumbSeparator}> / </span>
            <span>{topic.title}</span>
          </nav>

          <header className={styles.topicHeader}>
            {topic.icon ? <div className={styles.topicIcon}>{topic.icon}</div> : null}
            <div>
              <Heading as="h1" className={styles.topicTitle}>
                {topic.title}
              </Heading>
              <p className={styles.topicSummary}>{topic.summary}</p>
            </div>
          </header>

          {topic.explanation?.length ? (
            <section className={styles.section}>
              <Heading as="h2" className={styles.sectionTitle}>
                Simple explanation
              </Heading>
              {topic.explanation.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ) : null}

          {topic.keyPoints?.length ? (
            <section className={styles.section}>
              <Heading as="h2" className={styles.sectionTitle}>
                Things worth knowing
              </Heading>
              <ul className={styles.keyPoints}>
                {topic.keyPoints.map((point) => (
                  <li key={point} className={styles.keyPoint}>
                    <span className={styles.keyPointMarker}>▸</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {topic.cards?.length ? (
            <section className={styles.section}>
              <Heading as="h2" className={styles.sectionTitle}>
                Core concepts — click a card
              </Heading>
              <ConceptCards cards={topic.cards} />
            </section>
          ) : null}

          {topic.code ? (
            <section className={styles.section}>
              <Heading as="h2" className={styles.sectionTitle}>
                Example
              </Heading>
              <CodeBlock language={topic.code.language}>
                {topic.code.snippet}
              </CodeBlock>
            </section>
          ) : null}

          {topic.children.length ? (
            <section className={styles.section}>
              <Heading as="h2" className={styles.sectionTitle}>
                Subtopics
              </Heading>
              <TopicCardGrid topics={topic.children} />
            </section>
          ) : null}

          {topic.links?.length ? (
            <section className={styles.section}>
              <Heading as="h2" className={styles.sectionTitle}>
                Learn more
              </Heading>
              <ul className={styles.resourceList}>
                {topic.links.map((link) => (
                  <li key={link.href}>
                    <Link to={link.href}>{link.label} ↗</Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </main>
      </div>
    </Layout>
  );
}
