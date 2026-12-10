---
sidebar_position: 4
title: Content Creation and Publishing
---

# Content Creation and Publishing

Content creators build courses and content. Reviewers check them and publish them to learners. Nothing reaches learners until a reviewer publishes it.

## Overview

Aurora uses Sunbird's content services and editors for authoring, storing and searching content.

**Who uses it:** Content Creators, Content Reviewers, and Admins who manage content categories.

## Features

### 1. Content types

| Type | Examples |
|---|---|
| Video | MP4, WebM, YouTube links |
| Audio | MP3 and other common formats |
| Documents | PDF, EPUB e-books |
| Web | Web pages and HTML packages |
| Interactive | H5P activities |
| Assessments | Question sets (see [Question Bank and Assessments](./5_question-bank-and-assessments.md)) |

### 2. Courses

- Build a course by arranging content into units and lessons (a course outline).
- Add a course image, description and categories.
- Attach a certificate template to the course (see [Progress and Certificates](./10_progress-and-certificates.md)).

### 3. Categories

- Content is tagged with the organisation's categories, such as subject, level, language or skill.
- Admins define these categories (the framework) and their values, and link them to programmes.
- Learners use the categories to filter and find content.

### 4. Workspace

The workspace is where creators and reviewers manage their work.

| Page | Shows |
|---|---|
| Create | Start a new course, question set or upload |
| Drafts | My content not yet submitted |
| Submitted for review | My content waiting for a reviewer |
| Up for review | Content waiting for me to review (reviewers) |
| Published | Live content |
| All content | Everything I can see, filtered by status |
| Discover | Content created by others that I can reuse |

## Review and publishing

```text
   Creator                         Reviewer
   ───────                         ────────
   Draft ──submit──► In review ──approve & publish──► Live
     ▲                   │
     └──── send back ◄───┘   (with comments)

   Live ──unpublish──► Unlisted      Live / Draft ──retire──► Retired
```

1. The creator builds the content in the editor and saves it as a **draft**.
2. The creator submits it for review. Reviewers are notified.
3. The reviewer previews it exactly as a learner would see it.
4. The reviewer either:
   - **publishes** it, which makes it available to learners, or
   - **sends it back** with comments and reasons. The creator is notified and the content returns to draft.
5. Published content can later be unpublished or retired.

## Business rules

- Only reviewers can publish. A creator cannot publish their own work.
- Creators can edit or delete only their own drafts.
- Editing published content creates a new draft version. The live version stays available until the new one is published.
- Content is visible only in the programmes whose channel it belongs to.

## Configuration

| Setting | Default |
|---|---|
| Content channel per programme | Set when the programme is created |
| Categories (framework) per programme | Set when the programme is created |
| Notifications on submit, publish and reject | On |

:::info To confirm
These items are on the [roadmap](../10_roadmap.md) for the Next phase, not v1:
- bulk content upload and autosave;
- one course in several languages;
- sharing content between programmes;
- reviewers editing directly, with tracked changes.
:::
