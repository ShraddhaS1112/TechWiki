import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "Shraddha's Tech Wiki Stack",
  tagline: "Learn Build Connect the Dots",
  favicon: "img/favicon.ico",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://shraddhas1112.github.io",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/TechWiki/",

  // GitHub Pages deployment config
  organizationName: "ShraddhaS1112",
  projectName: "TechWiki",
  trailingSlash: false,

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        // Topic pages come from src/data/wiki-topics.json via the custom
        // plugin below, so the docs and blog plugins are not used.
        docs: false,
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  // Generates one page per topic in src/data/wiki-topics.json
  plugins: ["./plugins/wiki-topics-plugin.js"],

  themeConfig: {
    image: "img/docusaurus-social-card.jpg",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "TechWiki",
      logo: {
        alt: "TechWiki Logo",
        src: "img/logo.svg",
      },
      items: [
        { to: "/wiki/python", label: "Python", position: "left" },
        { to: "/wiki/cloud-and-aws", label: "Cloud & AWS", position: "left" },
        { to: "/wiki/backend", label: "Backend", position: "left" },
        { to: "/wiki/ai-and-llms", label: "AI & LLMs", position: "left" },
        {
          to: "/wiki/ai-and-llms/genai/agentic-workflows/langgraph",
          label: "LangGraph",
          position: "left",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Topics",
          items: [
            { label: "Python", to: "/wiki/python" },
            { label: "Cloud & AWS", to: "/wiki/cloud-and-aws" },
            { label: "Backend", to: "/wiki/backend" },
            { label: "Keycloak", to: "/wiki/backend/keycloak" },
            { label: "AI & LLMs", to: "/wiki/ai-and-llms" },
          ],
        },
        {
          title: "AI & LLMs",
          items: [
            { label: "GenAI", to: "/wiki/ai-and-llms/genai" },
            {
              label: "Agentic Workflows",
              to: "/wiki/ai-and-llms/genai/agentic-workflows",
            },
            {
              label: "LangGraph",
              to: "/wiki/ai-and-llms/genai/agentic-workflows/langgraph",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Shraddha's Tech Wiki. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
