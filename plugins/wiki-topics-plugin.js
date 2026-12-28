const fs = require("fs");
const path = require("path");
const { normalizeUrl } = require("@docusaurus/utils");

const DATA_FILE = path.join(__dirname, "..", "src", "data", "wiki-topics.json");
const TOPIC_COMPONENT = "@site/src/components/Wiki/TopicPage.tsx";

/**
 * Walk the topic tree and return one flat entry per page, remembering the
 * ancestors so each page can render breadcrumbs and child cards.
 */
function flattenTopics(topics, ancestors = []) {
  const entries = [];

  topics.forEach((topic) => {
    const trail = [...ancestors, topic];
    const routePath = trail.map((node) => node.slug).join("/");

    entries.push({ topic, trail, routePath });

    if (Array.isArray(topic.children)) {
      entries.push(...flattenTopics(topic.children, trail));
    }
  });

  return entries;
}

function wikiTopicsPlugin(context) {
  const { baseUrl } = context.siteConfig;
  const wikiUrl = (routePath) =>
    normalizeUrl([baseUrl, "wiki", routePath].filter(Boolean));

  return {
    name: "wiki-topics-plugin",

    getPathsToWatch() {
      return [DATA_FILE];
    },

    async loadContent() {
      return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    },

    async contentLoaded({ content, actions }) {
      const { addRoute, createData, setGlobalData } = actions;
      const entries = flattenTopics(content.topics ?? []);

      setGlobalData({ topics: content.topics ?? [] });

      await Promise.all(
        entries.map(async ({ topic, trail, routePath }) => {
          const { children = [], ...topicWithoutChildren } = topic;

          const payload = {
            ...topicWithoutChildren,
            href: wikiUrl(routePath),
            trail: trail.map((node, index) => ({
              title: node.title,
              icon: node.icon,
              href: wikiUrl(
                trail
                  .slice(0, index + 1)
                  .map((item) => item.slug)
                  .join("/")
              ),
            })),
            children: children.map((child) => ({
              title: child.title,
              icon: child.icon,
              summary: child.summary,
              href: wikiUrl(`${routePath}/${child.slug}`),
              childCount: Array.isArray(child.children)
                ? child.children.length
                : 0,
            })),
          };

          const dataPath = await createData(
            `${routePath.replace(/\//g, "--")}.json`,
            JSON.stringify(payload)
          );

          addRoute({
            path: wikiUrl(routePath),
            component: TOPIC_COMPONENT,
            exact: true,
            modules: { topic: dataPath },
          });
        })
      );
    },
  };
}

module.exports = wikiTopicsPlugin;
