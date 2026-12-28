export type CodeSample = {
  language: string;
  snippet: string;
};

export type TopicCard = {
  title: string;
  icon?: string;
  definition: string;
  detail?: string;
  code?: CodeSample;
};

export type TopicLink = {
  label: string;
  href: string;
};

/** A node exactly as it is written in src/data/wiki-topics.json. */
export type Topic = {
  slug: string;
  title: string;
  icon?: string;
  summary: string;
  explanation?: string[];
  keyPoints?: string[];
  cards?: TopicCard[];
  code?: CodeSample;
  links?: TopicLink[];
  children?: Topic[];
};

/** A child rendered as a navigation card on its parent page. */
export type ChildTopicLink = {
  title: string;
  icon?: string;
  summary: string;
  href: string;
  childCount: number;
};

/** A breadcrumb entry. */
export type TrailItem = {
  title: string;
  icon?: string;
  href: string;
};

/** What the plugin hands to the route component as the `topic` prop. */
export type TopicPayload = Omit<Topic, "children"> & {
  href: string;
  trail: TrailItem[];
  children: ChildTopicLink[];
};

/** Shape of the plugin global data, used by the sidebar and the home page. */
export type WikiGlobalData = {
  topics: Topic[];
};
