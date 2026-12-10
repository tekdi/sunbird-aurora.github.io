---
sidebar_position: 7
title: Sessions and Scheduling
---

# Sessions and Scheduling

Instructors schedule online and in-person sessions for their batches, including repeating sessions and single sessions shared by batches from several centres.

## Overview

A **session** is a scheduled meeting of one or more batches. Each occurrence of a repeating session is its own session, with its own attendance.

**Who uses it:** Instructors and Centre Heads schedule sessions. Learners see them in their timetable.

## Features

### 1. Session types

| Type | Details |
|---|---|
| **In-person** | A location (address, optional map coordinates) |
| **Online** | A meeting link; the provider is recorded so attendance can be captured automatically where supported |
| **Planned** | Part of the regular timetable |
| **Extra** | An additional session outside the regular timetable |

### 2. Session details

- Title, description, start and end time
- The batches it is for
- Subject and topics from the learning plan
- Status: draft, live, cancelled (archived)

### 3. Repeating sessions

- **Daily** or **weekly** on chosen days of the week.
- Ends on a date or after a number of occurrences.
- Each occurrence can be edited on its own.

### 4. One session for several batches

A single session can include batches from several centres, for example one online class for all batches studying the same subject and level. It is **one session record** linked to all the batches, not a copy per batch. All the batches share one subject and topic, which cannot differ per batch. Attendance is still recorded per learner, and each batch sees the session in its own timetable, marked as a shared session.

### 5. Changing and cancelling

When editing a repeating session, the instructor chooses:

- **This session only**, or
- **This and following sessions**.

Cancelling works the same way. Cancelled sessions stay in history but no longer appear in timetables.

## Workflow: scheduling a session for several centres

1. The instructor or centre head opens **Schedule session** and chooses **Several batches**.
2. They select batches from a picker grouped by centre, with search and select-all. Only batches assigned to them are listed. (Proposed: Aurora suggests batches that share the same subject, level and language.)
3. (Proposed: Aurora checks for timetable clashes with each batch's existing sessions.)
4. They set the session type, time, repetition, online link or location, and learning-plan topics.
5. Aurora creates the session(s) and notifies the batches.

## Business rules

- A session must have at least one batch.
- Instructors can include only batches assigned to them.
- Any instructor who teaches one of a session's batches can edit it, not only the person who created it.
- A session cannot be edited once it has started or been marked complete.
- Learners see the session's topics and can open the linked resources (before and after the session).
- End time must be after start time. Sessions cannot be created in the past.
- Repeating sessions are created up to a set limit ahead (for example one academic year).
- Changing the timing of future occurrences keeps the attendance already recorded for past occurrences.

## Configuration

| Setting | Default |
|---|---|
| Online meeting provider for automatic attendance | Zoom |
| How far ahead repeating sessions are created | End of the academic year |
| Default session length | 2 hours |

:::info To confirm
- **Google Meet** automatic attendance: not in v1 unless confirmed.
- **Creating meeting links automatically** from Aurora, rather than pasting a link: not in v1 unless confirmed.
- **Batch suggestions and clash checks** when scheduling for several batches: proposed, not yet confirmed for v1.
:::
