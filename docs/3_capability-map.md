---
sidebar_position: 3
title: Capability Map
---

# Capability Map

Aurora's apps sit on twelve capabilities, which share one foundation: Sunbird's content and assessment services, Aurora's own services and a single reporting database.

## The apps

| App | Used by | Purpose |
|---|---|---|
| **Learner portal** (web) | Learners | Sign up, learn, take assessments, track progress, download certificates |
| **Learner mobile app** | Learners | The learner portal on Android, with progress that syncs when the connection returns |
| **Instructor portal** | Instructors, Centre Heads | Manage learners, centres and batches, schedule sessions, mark attendance, follow the learning plan |
| **Admin portal** | Admins, Content Creators, Content Reviewers | Configure programmes, manage people and structure, create and publish content, issue certificates |

## The twelve capabilities

| Group | Capability | What it provides |
|---|---|---|
| **Set up** | [Programmes and configuration](./modules/1_programmes-and-configuration.md) | Many programmes on one installation, each a separate space with its own profile fields, courses, content and users |
| | [Users, registration and access](./modules/2_users-registration-and-access.md) | Mobile OTP sign-up, generic roles each organisation renames, admin levels it defines, permissions per role |
| | [Centres, batches and academic years](./modules/3_centres-batches-and-academic-years.md) | Learners grouped into batches within centres, with instructors and centre heads assigned |
| **Create** | [Content creation](./modules/4_content-creation-and-publishing.md) | Videos, audio, PDFs, e-books, web pages, YouTube and interactive H5P, arranged into courses |
| | [Question bank and assessments](./modules/5_question-bank-and-assessments.md) | Question banks, quizzes and tests with several question types |
| | [Review and publishing](./modules/4_content-creation-and-publishing.md#review-and-publishing) | A creator-to-reviewer workflow. Nothing reaches learners until it is published |
| **Deliver** | [Learning apps](./modules/6_learning-apps.md) | Learner web portal and mobile app; admin and instructor portals |
| | [Sessions and scheduling](./modules/7_sessions-and-scheduling.md) | Online and in-person sessions, including one session for batches across several centres |
| | [Learning plan](./modules/8_learning-plan.md) | A plan per subject or skill. Instructors mark topics complete for each batch |
| **Track** | [Attendance](./modules/9_attendance.md) | Per-session attendance, automatic capture for online sessions, corrections within a set window |
| | [Progress and certificates](./modules/10_progress-and-certificates.md) | Progress per learner and course, automatic certificates, a template per course |
| | [Notifications](./modules/11_notifications.md) and [Reporting](./modules/12_reporting.md) | SMS, push and email. All activity flows into one reporting database that any dashboard tool can read |

## How the parts fit together

```text
   Learner portal / mobile app      Instructor portal      Admin portal
                 \                         |                    /
                  \________________________|___________________/
                                           |
                                    API gateway
                     (sign-in check, programme check, permission check)
                                           |
   ┌──────────┬──────────┬──────────┬──────┴─────┬──────────┬──────────────┐
   Users &    Sessions   Attendance  Tracking &   Notifications  Sunbird content
   programmes                        certificates                & assessments
   └──────────┴──────────┴──────────┴────────────┴──────────┴──────────────┘
                                           |
                                every change is published
                                    as an event
                                           |
                                 Reporting database
                         (read by any dashboard or BI tool)
```

- **One sign-in** for all apps. A person signs in once and chooses the programme and role they are working in.
- **Every request carries the programme** the user is working in. The platform checks that the user belongs to that programme and holds a role that allows the action.
- **Every change becomes an event** (a user created, attendance marked, content completed, certificate issued). The reporting database is built from these events, so reports never slow down the apps.
