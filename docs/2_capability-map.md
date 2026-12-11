---
sidebar_position: 2
title: Capability Map
---

# Capability Map

Aurora's apps share one foundation: Sunbird's content and assessment services, Aurora's own services and a single reporting database. Each capability is described in detail in [Functional Modules](./modules/1_programmes-and-configuration.md).

## The apps

| App | Used by | Purpose |
|---|---|---|
| **Learner portal** (web) | Learners | Sign up, learn from courses and content, take assessments, see the timetable and join online sessions, track progress, download certificates |
| **Learner mobile app** | Learners | The learner portal on Android. Learning progress is saved on the device and synced when the connection returns |
| **Instructor portal** | Instructors, Centre Heads | Manage learners in their centres and batches, schedule sessions, mark and correct attendance, follow the learning plan, enter offline assessment scores, follow learner progress |
| **Admin portal** | Admins, Content Creators, Content Reviewers | Configure programmes, manage people, centres and batches, create, review and publish content and assessments, build learning plans, issue certificates |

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
