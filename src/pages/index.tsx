import type { ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import TopicCardGrid from "@site/src/components/Wiki/TopicCardGrid";
import {
  countTopics,
  useTopicHref,
  useWikiTopics,
} from "@site/src/components/Wiki/useWikiTopics";
import wikiStyles from "@site/src/components/Wiki/styles.module.css";
import styles from "./index.module.css";

function HomepageHeader(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const topics = useWikiTopics();
  const buildHref = useTopicHref();

  return (
    <header className={clsx("hero hero--primary", styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <p className={styles.heroNote}>
          {countTopics(topics)} topics, each with a short, plain-language
          explanation.
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to={buildHref(["ai-and-llms", "genai", "agentic-workflows", "langgraph"])}
          >
            Jump to LangGraph 🕸️
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const topics = useWikiTopics();
  const buildHref = useTopicHref();

  const cards = topics.map((topic) => ({
    title: topic.title,
    icon: topic.icon,
    summary: topic.summary,
    href: buildHref([topic.slug]),
    childCount: topic.children?.length ?? 0,
  }));

  return (
    <Layout
      title={siteConfig.title}
      description="A personal tech wiki: short, simple explanations for Python, Cloud & AWS and AI & LLMs."
    >
      <HomepageHeader />
      <main className={styles.main}>
        <Heading as="h2" className={wikiStyles.sectionTitle}>
          Browse topics
        </Heading>
        <TopicCardGrid topics={cards} />
      </main>
    </Layout>
  );
}
