---
sidebar_position: 2
title: Capability Map
---

# Capability Map

Aurora's apps share one foundation: Sunbird's content and assessment services, Aurora's own services and a single reporting database. Each capability is described in detail in [Functional Modules](./modules/1_programmes-and-configuration.md).

## The apps

| App | Used by | Purpose |
|---|---|---|
| **[Learner portal](./modules/6_learning-apps.md#learner-portal-and-mobile-app)** (web) | Learners | [Sign up](./modules/2_users-registration-and-access.md), learn from [courses and content](./modules/4_content-creation-and-publishing.md), take [assessments](./modules/5_question-bank-and-assessments.md), see the [timetable and join online sessions](./modules/7_sessions-and-scheduling.md), track [progress, download certificates](./modules/10_progress-and-certificates.md) |
| **[Learner mobile app](./modules/6_learning-apps.md#learner-portal-and-mobile-app)** | Learners | The learner portal on Android. [Learning progress is saved on the device](./modules/6_learning-apps.md#working-with-poor-connectivity) and synced when the connection returns |
| **[Instructor portal](./modules/6_learning-apps.md#instructor-portal)** | Instructors, Centre Heads | Manage learners in their [centres and batches](./modules/3_centres-batches-and-academic-years.md), [schedule sessions](./modules/7_sessions-and-scheduling.md), [mark and correct attendance](./modules/9_attendance.md), follow the [learning plan](./modules/8_learning-plan.md), enter [offline assessment scores](./modules/5_question-bank-and-assessments.md), follow [learner progress](./modules/10_progress-and-certificates.md) |
| **[Admin portal](./modules/6_learning-apps.md#admin-portal)** | Admins, Content Creators, Content Reviewers | [Configure programmes](./modules/1_programmes-and-configuration.md), [manage people](./modules/2_users-registration-and-access.md), [centres and batches](./modules/3_centres-batches-and-academic-years.md), [create, review and publish content](./modules/4_content-creation-and-publishing.md) and [assessments](./modules/5_question-bank-and-assessments.md), build [learning plans](./modules/8_learning-plan.md), issue [certificates](./modules/10_progress-and-certificates.md) |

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

- **One sign-in** for all apps, optionally through the programme's own identity provider. A person signs in once and chooses the programme and role they are working in.
- **Every request carries the programme** the user is working in. The platform checks that the user belongs to that programme and holds a role that allows the action.
- **Every change becomes an event** (a user created, attendance marked, content completed, certificate issued). Each service keeps its own data; the reporting database is built from these events, so reports can combine data from every service without querying the services themselves or slowing down the apps.
