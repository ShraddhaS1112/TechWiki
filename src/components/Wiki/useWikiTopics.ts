import { usePluginData } from "@docusaurus/useGlobalData";
import useBaseUrl from "@docusaurus/useBaseUrl";
import type { Topic, WikiGlobalData } from "./types";

/** The whole topic tree, straight from src/data/wiki-topics.json. */
export function useWikiTopics(): Topic[] {
  const data = usePluginData("wiki-topics-plugin") as WikiGlobalData | undefined;
  return data?.topics ?? [];
}

/** Builds the page URL for a topic from the slugs of its ancestors. */
export function useTopicHref(): (slugs: string[]) => string {
  const wikiBase = useBaseUrl("/wiki/");
  return (slugs: string[]) => `${wikiBase}${slugs.join("/")}`;
}

/** Total number of pages in the tree, used for the home page summary. */
export function countTopics(topics: Topic[]): number {
  return topics.reduce(
    (total, topic) => total + 1 + countTopics(topic.children ?? []),
    0
  );
}
