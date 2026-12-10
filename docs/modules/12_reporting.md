---
sidebar_position: 12
title: Reporting
---

# Reporting

All activity in Aurora flows into one reporting database that any dashboard tool can read.

## Overview

Aurora does not lock organisations into one dashboard tool. Instead, every change in the platform is published as an event, and a reporting service turns those events into easy-to-query tables. Organisations connect the BI tool they prefer, such as Superset, Metabase or Power BI.

**Who uses it:** Admins and data teams.

## Features

### 1. What is reported

| Area | Examples of questions answered |
|---|---|
| **People** | How many learners registered this month, by programme and location? How many are active? |
| **Structure** | How many centres and batches, and how many learners in each? |
| **Attendance** | Daily attendance per batch; learners with low attendance; trends over time |
| **Sessions** | Sessions held versus planned; online versus in-person |
| **Learning** | Course enrolments, progress and completions; time spent |
| **Assessments** | Scores per assessment; before-and-after improvement per batch |
| **Certificates** | Certificates issued per course and programme |
| **Content** | Published content by type and category; most-used content |

### 2. How it works

1. A change happens in Aurora (for example attendance is marked).
2. The service publishes an event describing it.
3. The reporting service receives the event, transforms it and updates the reporting tables.
4. Dashboards read the reporting tables.

Each service keeps its own data. The reporting database brings it together from the events, so reports can combine data from every service without querying the services themselves or slowing down the apps.

### 3. Custom fields in reports

Each programme's custom profile fields are available in reports without code changes.

### 4. Access

- Admins connect their dashboard tool to the reporting database.
- Dashboards should apply the same area limits as the apps (for example a Regional Admin sees only their region).

## Business rules

- The reporting database is read-only for dashboards.
- Reports keep history: archived users, moved learners and cancelled sessions remain visible in historical figures.
- Personal data in reports follows the organisation's data-protection policy.

:::info To confirm
- **Built-in dashboards:** whether v1 ships ready-made dashboards (for example a Superset starter pack), or only the reporting database.
:::
