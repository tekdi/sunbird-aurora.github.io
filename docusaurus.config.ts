import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const config: Config = {
  title: "Sunbird Aurora",
  tagline: "Open-source platform for running learning programmes of any size",
  favicon: "img/favicon.png",

  // GitHub Pages: the tekdi/sunbird-aurora.github.io repository is served at
  // https://tekdi.github.io/sunbird-aurora.github.io/
  // If a custom domain is added later, change url to it and baseUrl to "/".
  url: "https://tekdi.github.io",
  baseUrl: "/sunbird-aurora.github.io/",

  organizationName: "tekdi",
  projectName: "sunbird-aurora.github.io",
  trailingSlash: false,
  deploymentBranch: "gh-pages",

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          // Docs-only site: the documentation is the whole site, and
          // docs/1_about.md (slug "/") is the home page.
          routeBasePath: "/",
          sidebarPath: "./sidebars.ts",
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: "Sunbird Aurora",
      logo: {
        alt: "Sunbird Aurora",
        src: "img/logo.png",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "left",
          label: "Documentation",
        },
        {
          href: "https://github.com/tekdi/sunbird-aurora.github.io",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      copyright: `Sunbird Aurora · Co-created by Pratham and Tekdi Technologies · Copyright © ${new Date().getFullYear()} Tekdi Technologies. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
