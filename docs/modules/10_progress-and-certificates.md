---
sidebar_position: 10
title: Progress and Certificates
---

# Progress and Certificates

Aurora tracks each learner's progress through content and courses, decides when a course is complete, and issues a certificate automatically, using the course's own template where it has one.

## Overview

**Who uses it:** Learners see their own progress and certificates. Instructors, centre heads and admins see progress for their area. Admins can issue or re-issue certificates.

## Features

### 1. Content progress

- The player records when a learner starts, progresses through and finishes each piece of content.
- The learner can resume where they left off.
- **Content status:** not started, in progress, completed.

### 2. Course progress

- **Course progress** = completed content items ÷ total content items in the course, shown as a percentage.
- Progress is shown per unit and per lesson as well.
- **Course status:** enrolled, in progress, completed, certificate issued.

### 3. Course completion

A course is **complete** when:

1. every required content item in the course is completed, and
2. every assessment in the course is passed (at or above its pass mark).

Completion is decided by the platform, not by the app.

### 4. Certificates

- When a course is complete and has a certificate, **Aurora issues the certificate automatically.**
- **Template:** each course can have its own certificate template. If it has none, the programme's default template is used.
- **Contents:** learner name, course name, issue date, a unique certificate ID and the issuing organisation.
- **Format:** certificates are verifiable digital credentials, and can be viewed online or downloaded as PDF. They support non-Latin scripts, including Indic and right-to-left scripts.
- **Re-issue:** an admin can re-issue a certificate (for example after a name correction).

### 5. Viewing progress

- **Learner:** progress per course, certificates on their profile.
- **Instructor and centre head:** progress per learner and per batch, completion counts.
- **Admin:** course status and certificates for learners in their area, with search and filters.

## Workflow: from last lesson to certificate

1. The learner finishes the last content item of a course.
2. Aurora records the completion and recalculates course progress.
3. All content is complete and all assessments are passed, so Aurora marks the course **completed**.
4. The course has a certificate, so Aurora issues it with the course's template.
5. The learner is notified and sees the certificate on their profile.

## Business rules

- A certificate is issued only once per learner and course. Re-issue replaces it.
- Certificate issuing uses the learner's name as held in their profile.
- Progress already recorded is kept if the course is later changed. New content added to the course counts toward progress from then on.

## Configuration

| Setting | Default |
|---|---|
| Default certificate template | Set per programme |
| Template per course | Optional |
| Default pass mark | 40% |
| Certificate validity | No expiry |
| Who can re-issue certificates | Org Admin and Area Admins |

:::info To confirm
- **Certificate verification page:** a public page where anyone can check a certificate by its ID is proposed for v1.
- **Certificate validity:** confirm whether certificates expire.
:::
