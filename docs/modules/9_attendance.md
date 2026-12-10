---
sidebar_position: 9
title: Attendance
---

# Attendance

Attendance is recorded per session, captured automatically for online sessions, and rolled up into daily attendance for each batch. Corrections are allowed within a window the organisation sets.

## Overview

**Who uses it:** Instructors and Centre Heads mark and correct attendance. Admins follow it. Learners see their own record.

## Features

### 1. Two levels of attendance

| Level | Recorded against | Used for |
|---|---|---|
| **Session attendance** | One session | Who attended each class |
| **Daily attendance** | One batch, one day | Whether the learner attended that day at all |

Daily attendance is worked out from session attendance using the programme's rule (see Business rules). Instructors can also mark daily attendance directly for batches that do not use sessions.

### 2. Marking attendance

- The instructor opens a session (or a batch and date) and sees the learner list.
- They mark each learner, or mark everyone present and change the exceptions.
- **Attendance values:** present, absent. If the programme records instructors' own attendance (off by default), it can also use on leave and half day.
- Instructors do not have to mark every session. They must mark at least the minimum number of sessions a day that the programme sets (one by default). Learners in unmarked sessions are not counted absent for those sessions.
- Optional: a remark, the location (latitude and longitude) and a photo.

### 3. Automatic capture for online sessions

1. After an online session ends, Aurora fetches the participant list from the meeting provider.
2. It matches participants to learners (proposed: by email or name; see To confirm).
3. Matched learners are marked present. Learners in the session's batches who did not join are marked absent.
4. The instructor can review and correct the result later, within the correction window.

Automatic capture works only for meetings created under the organisation's connected account with a supported provider. A link from any other account, even with the same provider, is not captured, and attendance for that session must be marked by hand.

### 4. Corrections

- Attendance can be changed for past days within the **correction window** (15 days by default).
- Attendance can be reset (cleared) for a session within the same window.
- Attendance cannot be marked for future dates.

### 5. Attendance summaries

- Per learner: attendance percentage over a period, with a calendar view.
- Per batch and centre: daily attendance, trends, and learners with low attendance.
- Dashboards show daily attendance (combined across the day's sessions) by default. Users can open the session-by-session view when they need it.
- Attendance bands for highlighting: low, average and high, with thresholds set per programme.

## Workflow: from session to daily attendance

1. A batch has two sessions on Monday.
2. A learner attends the first session and misses the second.
3. Session attendance: present for session 1, absent for session 2.
4. The programme's rule is "present in any session counts as present for the day", so the learner's daily attendance for Monday is **present**.
5. If the instructor later corrects session 1 to absent (within the window), daily attendance becomes **absent** automatically.

## Business rules

- **Daily rule (default):** present in any session that day = present for the day. Absent from all of that day's sessions = absent.
- Daily attendance is recalculated whenever session attendance for that day is added, changed or deleted.
- One attendance record per learner, per session (or per batch and day). Marking again updates the record.
- Changes outside the correction window are refused by the platform, not just hidden in the app.
- Attendance is only marked for learners who are members of the session's batches.
- At least the programme's minimum number of sessions must be marked each day (one by default). Marking more is optional.
- Instructors' own attendance is not recorded unless the programme turns it on. Organisations that already track staff attendance in an HR system usually leave it off.
- Every change records who made it and when.

## Configuration

| Setting | Default |
|---|---|
| Daily attendance rule | Present in any session = present for the day |
| Correction window | 15 days |
| Allowed values for learners | Present, Absent |
| Minimum sessions to mark per day | 1 |
| Record instructors' own attendance | Off |
| Allowed values for instructors' own attendance (when on) | Present, On leave, Half day |
| Capture location and photo | Off |
| Automatic online attendance | On, for meetings created under the organisation's connected provider account |
| Attendance bands | Low below 33%, high above 66% |

:::info To confirm
- **Minimum time in an online session** to count as present (for example 50% of its length): proposed as a programme setting, off by default.
- **Matching participants to learners:** how online participants are matched to learners (email, name or a meeting registration link) needs confirming.
:::
