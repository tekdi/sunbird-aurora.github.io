---
sidebar_position: 4
title: Roles and Permissions
---

# Roles and Permissions

Aurora has seven generic roles. Every programme can rename them, and decides what each role can do and see.

## The roles at a glance

| Role | In one line | Main app |
|---|---|---|
| **Learner** | Signs up, learns from courses and content, takes assessments, earns certificates and tracks their own progress. | Learner web portal and mobile app |
| **Instructor** | Runs day-to-day learning for their batches: enrols learners, schedules sessions, marks attendance and follows the learning plan. | Instructor portal |
| **Centre Head** | Manages one or more centres and the instructors who work in them, and can do everything an instructor can. | Instructor portal |
| **Content Creator** | Builds courses, content, question banks, assessments and learning plans. | Admin portal |
| **Content Reviewer** | Checks content and publishes it to learners. Nothing reaches learners until a reviewer publishes it. | Admin portal |
| **Area Admin** | Manages one area of a programme, for example a state: creates centre heads, instructors and learners there, manages locations, centres and batches, approves registrations, follows attendance and progress, and issues certificates. | Admin portal |
| **Programme Admin** | Sets up programmes, structure, roles, rules and users. Admins exist at the levels each programme defines. | Admin portal |

## How roles work

- **A role is held within a sub-programme.** A person can belong to several sub-programmes and hold a different role in each. After signing in, they choose the sub-programme and role they want to work in.
- **Every role has a fixed code and an editable display name.** The code is what the platform uses for permissions. The display name is what users see (for example "Facilitator" instead of "Instructor"). Renaming a role never changes what it can do.
- **Access is limited to the person's area.** Instructors see only their batches. Centre heads see only their centres. Admins see only the part of the programme their level covers (for example one region).

## Permission matrix (default)

The table below is the default when a programme is created. The Programme Admin can change it per sub-programme.

| Action | Learner | Instructor | Centre Head | Content Creator | Content Reviewer | Area Admin | Programme Admin |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| **Programmes and configuration** |
| Create and configure programmes | | | | | | | ✓ |
| Define admin levels, roles and permissions | | | | | | | ✓ |
| Manage locations (for example districts and blocks) | | | | | | ✓ own area | ✓ |
| Manage top-level locations (for example states) | | | | | | | ✓ |
| **People** |
| Self-register | ✓ | | | | | | |
| Approve or reject registrations | | | ✓ own location area | | | ✓ own area | ✓ |
| Add, edit or remove learners | | ✓ own batches | ✓ own centres | | | ✓ own area | ✓ |
| Add, edit or move instructors | | | ✓ own centres | | | ✓ own area | ✓ |
| Create centre heads | | | | | | ✓ own area | ✓ |
| Create admins | | | | | | | ✓ |
| **Centres and batches** |
| Create, edit and delete centres | | | ✓ if allowed | | | ✓ own area | ✓ |
| Create batches | | | ✓ own centres | | | ✓ own area | ✓ |
| Assign learners to batches | | ✓ own batches | ✓ own centres | | | ✓ own area | ✓ |
| **Content** |
| Create and edit own content | | | | ✓ | ✓ | | |
| Review, approve, reject and publish | | | | | ✓ | | |
| Learn from published content | ✓ | | | | | | |
| **Sessions and attendance** |
| Schedule, edit and cancel sessions | | ✓ own batches | ✓ own centres | | | | |
| Mark and correct attendance | | ✓ own batches | ✓ own centres | | | | |
| **Learning plan and assessments** |
| Create and edit learning plans | | | | ✓ | ✓ | | |
| Mark learning-plan topics complete | | ✓ own batches | ✓ own centres | | | | |
| Take assessments | ✓ | | | | | | |
| Enter or approve offline scores | | ✓ own batches | ✓ own centres | | | | |
| **Results** |
| View own progress and certificates | ✓ | | | | | | |
| View progress and attendance of others | | ✓ own batches | ✓ own centres | | | ✓ own area | ✓ |
| Issue or re-issue certificates manually | | | | | | ✓ own area | ✓ |
| **Surveys and observations** |
| Fill in survey forms | ✓ | | | | | | |
| Fill in and submit observation checklists | | ✓ own batches | ✓ own centres | | | | |

## Role details

### Learner

- Registers with a mobile number and a one-time password (OTP), or is added by an instructor or admin. Can reset a forgotten password.
- Sees the courses and content assigned to them and their batch. Learns from videos, audio, PDFs, e-books, web pages, YouTube videos and interactive (H5P) activities. Takes assessments and quizzes. Fills in survey forms. Sees the timetable of upcoming sessions and joins online sessions.
- Sees their progress in each course. Gets a certificate automatically on completing a course that has one. Views and downloads certificates from their profile. Receives notifications by SMS, app notification or email.

### Instructor

- Sees the centres and batches they are assigned to. Adds, updates and removes learners. Assigns learners to a batch or moves them to another batch.
- Schedules online and in-person sessions, including one session for batches from several centres. Marks attendance for each session (online attendance can be captured automatically). Corrects attendance for past days within the period the programme allows.
- Sees the plan for each subject or skill. Adds topics to a session. Marks topics complete.
- Sees learners' attendance, progress and assessment scores, including before-and-after tests. Fills in observation checklists.

### Centre Head

Everything an instructor can do, plus:

- creates batches inside their centres, and creates and manages centres if the programme allows it;
- adds instructors, assigns them to centres and moves them between centres;
- reviews new registrations in their location area and approves or rejects them;
- follows attendance and progress across all their centres and batches.

### Content Creator

- Uploads content of every supported type and builds courses from units and lessons.
- Creates questions, question banks and assessments.
- Tags content with the programme's categories (subject, level, language, skill).
- Creates and uploads learning plans (curriculum).
- Edits or deletes their own drafts and sends them for review.

### Content Reviewer

- Can do everything a content creator can, including creating content and learning plans.
- Sees everything waiting for review.
- Previews content, courses and assessments as a learner would see them.
- Sends items back with comments, or approves them.
- Publishes approved items, which makes them available to learners.
- Unpublishes (unlists) published items.

### Area Admin

Works only within their area, for example one state.

- Manages the lower location levels in their area, for example districts and blocks.
- Creates centre heads, instructors and learners, and moves them between centres. Approves or rejects new registrations.
- Creates, edits and deletes centres, and creates batches inside them.
- Follows attendance, progress and results across all centres and batches in their area. Does not mark attendance or schedule sessions.
- Issues or re-issues certificates for learners in their area.

### Programme Admin

Everything an area admin can do, across the whole programme, plus:

- creates and configures programmes, their content setup, profile fields and rules;
- defines admin levels, renames roles and changes what each role can do;
- manages top-level locations, for example states;
- creates admins and assigns their areas.
