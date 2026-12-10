---
sidebar_position: 3
title: Centres, Batches and Academic Years
---

# Centres, Batches and Academic Years

Learners are grouped into batches within centres, with instructors and centre heads assigned. Programmes that run in yearly cycles organise this structure by academic year.

## Overview

| Building block | What it is |
|---|---|
| **Centre** | A place where learning happens, physical or remote. Tagged with its location. |
| **Batch** | A group of learners within one centre, who learn together and share a timetable. |
| **Batch membership** | A learner's or instructor's place in a batch, with its own status. |
| **Academic year** | The period a programme's structure and activity belongs to. |

**Who uses it:** Admins and Centre Heads create the structure. Instructors work within it.

## Features

### 1. Centres

- Create a centre with a name, location tags, address and any custom fields the programme defines (for example a map link or the centre type: regular or remote).
- Edit, deactivate or archive a centre.
- Assign centre heads and instructors to centres.
- Search and filter centres by location, status and custom fields.

### 2. Batches

- Create batches inside a centre, with the programme's batch fields (for example subject, level, language or medium).
- Batch names are unique within their centre.
- Assign instructors to batches.
- Deactivate or archive a batch.

### 3. Batch membership

- Add learners to a batch, one at a time or in bulk.
- Move a learner to another batch. The old membership is kept as **reassigned** for history.
- Record the reason when a learner leaves (for example drop-out).

| Membership status | Meaning |
|---|---|
| Active | Currently in the batch |
| Inactive | Temporarily not attending |
| Dropped out | Left the programme, with a reason |
| Reassigned | Moved to another batch |
| Archived | Removed |

Programmes can add their own statuses (for example *completed* or *placed*).

### 4. Academic years

- Create academic years with a start date, end date and name.
- One academic year is **active** at a time. All new centres, batches, memberships and activity belong to it.
- Users can view previous years. Previous years are read-only.
- Programmes that do not run in yearly cycles can switch academic years off.

## Workflow: setting up a centre

1. An admin (or a centre head, if allowed) creates the centre and tags its location.
2. They create batches inside it.
3. They assign the centre head and instructors.
4. Instructors add learners to their batches, or admins add them in bulk.

## Business rules

- A batch always belongs to exactly one centre.
- A learner can be in more than one batch if the programme allows it (for example one batch per subject).
- People see centres and batches only within their own area (see [Roles and Permissions](../2_roles-and-permissions.md)).
- Creating centres and batches needs an active academic year when the programme uses academic years.
- A learner cannot be marked as dropped out on a day their attendance has already been marked.

## Configuration

| Setting | Default |
|---|---|
| Centre heads may create centres | No |
| Centre types | Regular, Remote |
| Learners may be in more than one batch | Yes |
| Extra membership statuses | None |
| Academic years used | Yes |

:::info To confirm
- **Automatic yearly cycles** (next year set up in advance, with an overlap period) are on the [roadmap](../10_roadmap.md) for the Next phase. In v1, academic years are created by an admin.
- **Batch capacity:** whether batches have a maximum size and automatic assignment.
:::
