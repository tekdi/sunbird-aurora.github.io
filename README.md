# Sunbird Aurora Documentation

Functional documentation for **Sunbird Aurora**, a free, open-source platform for running learning programmes of any size. It is co-created by Pratham and Tekdi Technologies as part of the Sunbird family of Digital Public Goods.

Published at: https://tekdi.github.io/sunbird-aurora.github.io/

The site is built with [Docusaurus](https://docusaurus.io/).

## Structure

```text
docs/
├── 1_about.md                        Home page: what Aurora is and who it is for
├── 2_capability-map.md               Apps and capabilities
├── 3_key-concepts.mdx                Installation, programmes, domains, locations, areas, memberships
├── 4_roles-and-permissions.md        Roles and the permission matrix
├── 5_workflows.md                    End-to-end journeys (read before the modules)
├── modules/                          One page per capability (sidebar position 6)
├── 7_configuration-catalogue.md      Every configurable setting
├── 8_non-functional-requirements.md
├── 9_integrations.md
├── 9_infrastructure.mdx              Hidden from the sidebar (unlisted) until the technical docs are added
├── 10_open-questions.md              Decisions still to be confirmed
├── 11_glossary.md
└── 12_contact-us.md
```

The sidebar is generated from this folder structure. The number at the start of each file name sets its order and does not appear in the URL.

## Writing guidelines

- Describe Aurora's intended, generic behaviour. Use the generic terms (Learner, Instructor, Centre Head, Centre, Batch, Programme), not any one programme's names.
- This site is public. Do not add internal identifiers, credentials or security findings.
- Mark undecided points with an `:::info To confirm` box that states the proposed default, and list them in `docs/10_open-questions.md`.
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
