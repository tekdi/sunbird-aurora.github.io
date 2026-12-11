---
sidebar_position: 4
title: Roles and Permissions
---

# Roles and Permissions

Aurora has seven generic roles. Every Programme can rename them, and decides what each role can do and see.

## The roles at a glance

| Role | In one line | Main app |
|---|---|---|
| **Learner** | Signs up, learns from courses and content, takes assessments, earns certificates and tracks their own progress. | Learner web portal and mobile app |
| **Instructor** | Runs day-to-day learning for their batches: enrols learners, schedules sessions, marks attendance and follows the learning plan. | Instructor portal |
| **Centre Head** | Manages one or more centres and the instructors who work in them, and can do everything an instructor can. | Instructor portal |
| **Content Creator** | Builds courses, content, question banks and assessments. | Admin portal |
| **Content Reviewer** | Checks content and publishes it to learners. Nothing reaches learners until a reviewer publishes it. | Admin portal |
| **Area Admin** | Manages one area of a programme, for example a district: creates centre heads, instructors and learners there, manages centres and batches, schedules sessions, marks attendance, follows the learning plan and results, and issues certificates. | Admin portal |
| **Programme Admin** | Sets up programmes, structure, roles, rules and users. Admins exist at the levels each Programme defines. | Admin portal |

## How roles work

- **A role is held within a programme.** A person can belong to several programmes and hold a different role in each. After signing in, they choose the programme and role they want to work in.
- **Every role has a fixed code and an editable display name.** The code is what the platform uses for permissions. The display name is what users see (for example "Facilitator" instead of "Instructor"). Renaming a role never changes what it can do.
- **Access is limited to the person's area.** Instructors see only their batches. Centre heads see only their centres. Admins see only the part of the Programme their level covers (for example one region).

## Permission matrix (default)

The table below is the default when a programme is created. The Programme Admin can change it per programme.

| Action | Learner | Instructor | Centre Head | Content Creator | Content Reviewer | Area Admin | Programme Admin |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **Programmes and configuration** |
| Create and configure programmes | | | | | | | ✓ |
| Define admin levels, roles and permissions | | | | | | | ✓ |
| **People** |
| Self-register | ✓ | | | | | | |
| Add, edit or remove learners | | ✓ own batches | ✓ own centres | | | ✓ own area | ✓ |
| Add, edit or move instructors | | | ✓ own centres | | | ✓ own area | ✓ |
| Create centre heads and lower-level admins | | | | | | ✓ own area | ✓ |
| **Centres and batches** |
| Create centres | | | ✓ if allowed | | | ✓ own area | ✓ |
| Create batches | | | ✓ own centres | | | ✓ own area | ✓ |
| Assign learners to batches | | ✓ own batches | ✓ own centres | | | ✓ own area | ✓ |
| **Content** |
| Create and edit own content | | | | ✓ | ✓ | ✓ | ✓ |
| Review, approve, reject and publish | | | | | ✓ | ✓ | ✓ |
| Learn from published content | ✓ | | | | | | |
| **Sessions and attendance** |
| Schedule, edit and cancel sessions | | ✓ own batches | ✓ own centres | | | ✓ own area | |
| Mark and correct attendance | | ✓ own batches | ✓ own centres | | | ✓ own area | |
| **Learning plan and assessments** |
| Mark learning-plan topics complete | | ✓ own batches | ✓ own centres | | | ✓ own area | |
| Take assessments | ✓ | | | | | | |
| Enter or approve offline scores | | ✓ own batches | ✓ own centres | | | ✓ own area | |
| **Results** |
| View own progress and certificates | ✓ | | | | | | |
| View progress and attendance of others | | ✓ own batches | ✓ own centres | | | ✓ own area | ✓ |
| Issue or re-issue certificates manually | | | | | | ✓ own area | ✓ |

## Role details

### Learner

- **Getting started:** registers with a mobile number and a one-time password (OTP), or is added by an instructor or admin. Can reset a forgotten password.
- **Learning:** sees the courses and content assigned to them and their batch. Learns from videos, audio, PDFs, e-books, web pages, YouTube videos and interactive (H5P) activities. Takes assessments and quizzes. Submit survay forms. Sees the timetable of upcoming sessions and joins online sessions.
- **Results:** sees their progress in each course. Gets a certificate automatically on completing a course that has one. Views and downloads certificates from their profile. Receives notifications by SMS, app notification or email.

### Instructor

- **Learners:** sees the centres and batches they are assigned to. Adds, updates and removes learners. Assigns learners to a batch or moves them to another batch.
- **Sessions and attendance:** schedules online and in-person sessions, including one session for batches from several centres. Marks attendance for each session (online attendance can be captured automatically). Corrects attendance for past days within the period the Programme allows.
- **Learning plan:** sees the plan for each subject or skill. Adds topics to a session. Marks topics complete.
- **Tracking:** sees learners' attendance, progress and assessment scores, including before-and-after tests.

### Centre Head

Everything an instructor can do, plus:

- creates and manages centres, and batches inside them, if the Programme allows it;
- adds instructors, assigns them to centres and moves them between centres;
- follows attendance and progress across all their centres and batches.

### Content Creator

- Uploads content of every supported type and builds courses from units and lessons.
- Creates questions, question banks and assessments.
- Tags content with the Programme's categories (subject, level, language, skill).
- Creates and uploads learning plans(curriculum).
- Edits or deletes their own drafts and sends them for review.

### Content Reviewer

- Sees everything waiting for review.
- Previews content, courses and assessments as a learner would see them.
- Sends items back with comments, or approves them.
- Publishes approved items, which makes them available to learners.
