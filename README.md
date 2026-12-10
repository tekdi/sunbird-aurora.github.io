# Sunbird Aurora Documentation

Functional documentation for **Sunbird Aurora**, a free, open-source platform for running learning programmes of any size. It is co-created by Pratham and Tekdi Technologies as part of the Sunbird family of Digital Public Goods.

Published at: https://tekdi.github.io/sunbird-aurora.github.io/

The site is built with [Docusaurus](https://docusaurus.io/).

## Structure

```text
docs/
├── 1_about.md                       Home page: what Aurora is and who it is for
├── 2_roles-and-permissions.md       Roles, admin levels, permission matrix
├── 3_capability-map.md              Apps and the twelve v1 capabilities
├── modules/                         One page per capability
├── 5_workflows.md                   End-to-end journeys
├── 6_configuration-catalogue.md     Every configurable setting
├── 7_non-functional-requirements.md
├── 8_integrations.md
├── 9_infrastructure.mdx             Servers, total resources, prerequisites
├── 10_roadmap.md
├── 11_open-questions.md             Decisions still to be confirmed
└── 12_glossary.md
```

The sidebar is generated from this folder structure. The number at the start of each file name sets its order and does not appear in the URL.

## Writing guidelines

- Describe Aurora's intended, generic behaviour. Use the generic terms (Learner, Instructor, Centre Head, Centre, Batch, Programme), not any one organisation's names.
- This site is public. Do not add internal identifiers, credentials or security findings.
- Mark undecided points with an `:::info To confirm` box that states the proposed default, and list them in `docs/11_open-questions.md`.
- Use relative file links between pages (for example `./modules/9_attendance.md`). The build fails on broken links.

## Local development

Requires Node.js 18 or later.

```bash
npm install
npm run start     # local server at http://localhost:3000/sunbird-aurora.github.io/
npm run build     # production build into ./build (fails on broken links)
npm run serve     # serve the production build locally
```

## Deployment

The site deploys to the `gh-pages` branch, which GitHub Pages serves:

```bash
GIT_USER=<your-github-username> npm run deploy
```
