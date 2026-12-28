import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import type { ChildTopicLink } from "./types";
import styles from "./styles.module.css";

type TopicCardGridProps = {
  topics: ChildTopicLink[];
};

/** Grid of clickable cards that navigate to another topic page. */
export default function TopicCardGrid({
  topics,
}: TopicCardGridProps): ReactNode {
  return (
    <div className={styles.grid}>
      {topics.map((topic) => (
        <Link key={topic.href} to={topic.href} className={styles.linkCard}>
          {topic.icon ? <span className={styles.cardIcon}>{topic.icon}</span> : null}
          <span className={styles.cardTitle}>{topic.title}</span>
          <p className={styles.cardText}>{topic.summary}</p>
          <div className={styles.cardMeta}>
            {topic.childCount > 0
              ? `${topic.childCount} subtopic${topic.childCount > 1 ? "s" : ""} →`
              : "Read more →"}
          </div>
        </Link>
      ))}
    </div>
  );
}
