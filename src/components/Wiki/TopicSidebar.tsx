import type { ReactNode } from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { useLocation } from "@docusaurus/router";
import { useTopicHref, useWikiTopics } from "./useWikiTopics";
import type { Topic } from "./types";
import styles from "./styles.module.css";

type BranchProps = {
  topics: Topic[];
  parentSlugs: string[];
  currentPath: string;
  buildHref: (slugs: string[]) => string;
};

function TopicBranch({
  topics,
  parentSlugs,
  currentPath,
  buildHref,
}: BranchProps): ReactNode {
  return (
    <ul className={styles.tree}>
      {topics.map((topic) => {
        const slugs = [...parentSlugs, topic.slug];
        const href = buildHref(slugs);
        const isActive = currentPath.replace(/\/$/, "") === href.replace(/\/$/, "");

        return (
          <li key={href}>
            <Link
              to={href}
              className={clsx(styles.treeLink, isActive && styles.treeLinkActive)}
            >
              {topic.icon ? `${topic.icon} ` : ""}
              {topic.title}
            </Link>
            {topic.children?.length ? (
              <TopicBranch
                topics={topic.children}
                parentSlugs={slugs}
                currentPath={currentPath}
                buildHref={buildHref}
              />
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

/** Navigation tree for every topic in the wiki, generated from the JSON. */
export default function TopicSidebar(): ReactNode {
  const topics = useWikiTopics();
  const buildHref = useTopicHref();
  const { pathname } = useLocation();

  return (
    <nav className={styles.sidebar} aria-label="Wiki topics">
      <div className={styles.sidebarTitle}>All topics</div>
      <TopicBranch
        topics={topics}
        parentSlugs={[]}
        currentPath={pathname}
        buildHref={buildHref}
      />
    </nav>
  );
}
