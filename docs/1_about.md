---
sidebar_position: 1
slug: /
title: About Sunbird Aurora
---

# About Sunbird Aurora

Sunbird Aurora is a free, open-source platform for running learning programmes of any size. It brings content, assessments, centres and batches, sessions, attendance, progress and certificates together in one place. One installation can serve many programmes.

## What Aurora is

Aurora is part of the [Sunbird](https://sunbird.org) family of Digital Public Goods. Pratham and Tekdi Technologies co-created it while building Pratham's learning platform, then made it general so that any programme can use it. Every capability is already in daily use across Pratham's programmes in several Indian states.

## How Aurora relates to Sunbird

Sunbird offers building blocks that can be combined into learning platforms. Aurora reuses the blocks for content, assessments and certificates, and adds its own services for running programmes through centres, batches, instructors and classes.

### What Aurora reuses

| Sunbird building block | What Aurora uses it for |
|---|---|
| **Sunbird Knowlg** | Storing, organising, searching and serving content and courses, and the content categories (frameworks) used to tag them |
| **Sunbird inQuiry** | Question banks and question sets for assessments |
| **Sunbird editors and players** | Creating content, courses and question sets, and playing every content type |
| **Sunbird RC** | Issuing verifiable certificates |

### What Aurora adds

Aurora's own services cover what is needed to run a structured, blended programme:

- **Programmes:** many programmes on one installation, each with its own courses, web address, roles, profile fields and rules.
- **People and access:** registration with mobile OTP, approval, and roles held per programme and limited to each person's area.
- **Centres, batches and academic years**, tagged with the programme's own location levels.
- **Sessions:** online and in-person classes, repeating sessions, and one session shared by batches from several centres.
- **Attendance:** marked by instructors, captured automatically for online sessions, with a correction window.
- **Learning plans** that instructors follow and mark complete for each batch.
- **Progress, offline assessment scores and automatic certificates.**
- **Surveys and observations:** survey forms that learners and staff fill in, and observation checklists.
- **Notifications** by email, SMS, push and in-app.
- **A reporting database** built from events, which any dashboard tool can read.

Aurora does not use Sunbird Lern. Users, batches, enrolment and progress are handled by Aurora's own services, because in Aurora they belong to a programme and are tied to centres, locations and areas.

### Aurora, Sunbird ED and Sunbird Lern

[Sunbird ED](https://ed.sunbird.org) (its latest release is Sunbird Spark) is a ready-to-use learning platform with a web portal and apps. [Sunbird Lern](https://lern.sunbird.org) is a building block for user accounts, course batches, progress and certificates.

**Like Sunbird ED, Aurora offers online learning:** a content library learners can browse, self-paced courses on the web and the Android app, progress saved offline, online assessments and automatic certificates.

**Aurora also supports:**

- learning organised through centres and batches, with instructors;
- live online and in-person classes, with attendance captured automatically for online classes;
- learning plans that instructors follow and mark complete;
- paper tests, with marks entered by instructors;
- several programmes on one installation, each with its own courses , roles and rules;
- admins who manage only their own area;
- a reporting database that any dashboard tool can read.

| If you need… | Consider |
|---|---|
| A ready-to-use learning platform for large-scale content discovery, distribution and self-paced learning, with support for courses, assessments, user engagement and digital credentials | **Sunbird ED** |
| Reusable learning-management services such as user accounts, authentication, course batches, enrolment, progress tracking, groups and certificates to integrate into your own application | **Sunbird Lern** |
| Structured, instructor-led learning through centres and batches, with scheduled online and in-person sessions, attendance and batch-level learning plans, alongside  online self-paced courses, assessments and certificates | **Sunbird Aurora** |
| Multiple independent learning programmes on a shared installation, each with its own courses, roles, configuration and area-based administrative access | **Sunbird Aurora** |

## Design principles

| Principle | What it means in practice |
|---|---|
| **Reusable building blocks, not one-off apps** | Common capabilities (users, centres, sessions, attendance, tracking, notifications) are built once and shared by every programme and app. |
| **Configuration before customisation** | Programme, Roles, admin levels, profile fields and rules are configurable through API's. |
| **Structured, blended learning** | Instructors, centres, batches, online and in-person sessions and attendance sit alongside self-paced courses. |
| **Works where connectivity is poor** | Learners can use a mobile app, and learning progress is queued and synced when the connection returns. |
| **Open and free** | There is no licence fee. Programmes install, adapt and extend Aurora themselves, and contribute back. |

## Who it is for

- Schools and colleges
- NGO programmes
- Skilling and training providers
- Government programmes
- Large programmes that train people at scale

Each programme names roles, centres and groups in its own words. The building blocks stay the same.

| Type of programme | Learner | Instructor | Centre Head | Centre | Batch |
|---|---|---|---|---|---|
| School system | Student | Teacher | Principal | School | Class |
| College or university | Student | Lecturer | Head of department | Department | Section |
| NGO programme | Participant | Facilitator | Centre coordinator | Learning centre | Batch |
| Skilling provider | Trainee | Trainer | Centre head | Training centre | Cohort |
| Corporate training | Employee | Trainer or manager | Branch head | Branch or office | Team |

## What Aurora is not

Knowing the scope early helps you decide whether Aurora fits.

- **Not a video-conferencing tool.** Online sessions run on a meeting provider such as Zoom. Aurora schedules them, shares the link and records attendance.
- **Not a school or HR management system.** Aurora does not handle fees, payments, admissions or payroll.
- **No course sales.** Aurora assigns courses to learners and batches. It has no storefront or payments for selling courses.
- **The mobile app is for Android.** On other devices, learners use the learner web portal.

## How to read this documentation

| Section | Read it to learn |
|---|---|
| [Capability Map](./2_capability-map.md) | Aurora's apps and how the parts fit together |
| [Key Concepts](./3_key-concepts.mdx) | Installation, programmes, domains, locations, areas and memberships, and how they nest |
| [Roles and Permissions](./4_roles-and-permissions.md) | Who uses Aurora and what each role can do |
| [End-to-End Workflows](./5_workflows.md) | How the capabilities work together in real journeys |
| [Functional Modules](./modules/1_programmes-and-configuration.md) | Each capability in detail: features, workflows, rules and settings |
| [Configuration Catalogue](./7_configuration-catalogue.md) | Every setting a programme can change |
| [Non-Functional Requirements](./8_non-functional-requirements.md) | Security, multi-tenancy, scale, offline use and languages |
| [Integrations](./9_integrations.md) | External systems Aurora works with |
| [FAQ](./10_faq.md) | Quick answers for anyone evaluating Aurora |
| [Glossary](./11_glossary.md) | Terms used across the documentation |
| [Contact Us](./12_contact-us.md) | Who builds Aurora and how to reach us |
