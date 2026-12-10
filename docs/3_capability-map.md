---
sidebar_position: 3
title: Capability Map
---

# Capability Map

Aurora's apps sit on twelve capabilities, which share one foundation: Sunbird's content and assessment services, Aurora's own services and a single reporting database.

## The apps

| App | Used by | Purpose |
|---|---|---|
| **Learner portal** (web) | Learners | Sign up, learn from courses and content, take assessments, see the timetable and join online sessions, track progress, download certificates |
| **Learner mobile app** | Learners | The learner portal on Android. Learning progress is saved on the device and synced when the connection returns |
| **Instructor portal** | Instructors, Centre Heads | Manage learners in their centres and batches, schedule sessions, mark and correct attendance, follow the learning plan, enter offline assessment scores, follow learner progress |
| **Admin portal** | Admins, Content Creators, Content Reviewers | Configure programmes, manage people, centres and batches, create, review and publish content and assessments, build learning plans, issue certificates |

## The twelve capabilities

| Group | Capability | What it provides |
|---|---|---|
| **Set up** | [Programmes and configuration](./modules/1_programmes-and-configuration.md) | Many programmes on one installation, each a separate space with its own profile fields, courses, content, users and rules. Programmes can be nested and offered on their own web addresses |
| | [Users, registration and access](./modules/2_users-registration-and-access.md) | Self-registration with mobile OTP, or being added by an instructor or admin. Optional approval after registration. Optional single sign-on with the organisation's own identity provider. Ready-made roles (such as Learner, Instructor and Admin) that each organisation can rename in its own words, for example "Teacher" instead of "Instructor". Each organisation sets up its own admin levels, such as region and district admins who manage only their own area, and decides what each role can see and do. A person can hold a different role in each programme |
| | [Centres, batches and academic years](./modules/3_centres-batches-and-academic-years.md) | Learners grouped into batches within centres, with instructors and centre heads assigned. Programmes that run in yearly cycles organise this by academic year |
| **Create** | [Content creation](./modules/4_content-creation-and-publishing.md) | Videos, audio, PDFs, e-books, web pages, YouTube and interactive H5P, arranged into courses and tagged with the organisation's categories (subject, level, language, skill) |
| | [Question bank and assessments](./modules/5_question-bank-and-assessments.md) | Question banks, quizzes and tests with several question types, plus offline (paper) tests whose scores instructors enter and approve |
| | [Review and publishing](./modules/4_content-creation-and-publishing.md#review-and-publishing) | A creator-to-reviewer workflow. Nothing reaches learners until it is published |
| **Deliver** | [Learning apps](./modules/6_learning-apps.md) | Learner web portal and mobile app; admin and instructor portals |
| | [Sessions and scheduling](./modules/7_sessions-and-scheduling.md) | Online and in-person sessions, one-off or repeating, including one session for batches across several centres. Topics for a session come from the learning plan |
| | [Learning plan](./modules/8_learning-plan.md) | A plan of topics and sub-topics per subject or skill, with resources for instructors and learners. Created on screen or uploaded from a spreadsheet and edited later. Instructors mark topics complete for each batch |
| **Track** | [Attendance](./modules/9_attendance.md) | Per-session attendance rolled up into daily attendance. Automatic capture for online sessions held on a supported meeting provider (Zoom in v1); in-person sessions are marked by the instructor. Corrections within a window the organisation sets |
| | [Progress and certificates](./modules/10_progress-and-certificates.md) | Progress per learner and course, automatic certificates on completion, a template per course that falls back to the programme's default |
| | [Notifications](./modules/11_notifications.md) and [Reporting](./modules/12_reporting.md) | SMS, push and email. All activity flows into one reporting database that any dashboard or BI tool can read |

Items planned after version 1, such as bulk content upload, one course in several languages and sharing content between programmes, are listed in the [Roadmap](./10_roadmap.md).

## How the parts fit together

```text
   Learner portal / mobile app      Instructor portal      Admin portal
                 \                         |                    /
                  \________________________|___________________/
                                           |
                                 Checks on every request
                     (signed in, member of the programme, role allows it)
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

- **One sign-in** for all apps, optionally through the organisation's own identity provider. A person signs in once and chooses the programme and role they are working in.
- **Every request carries the programme** the user is working in. The platform checks that the user belongs to that programme and holds a role that allows the action.
- **Every change becomes an event** (a user created, attendance marked, content completed, certificate issued). Each service keeps its own data; the reporting database is built from these events, so reports can combine data from every service without querying the services themselves or slowing down the apps.
