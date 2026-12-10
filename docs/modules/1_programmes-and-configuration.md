---
sidebar_position: 1
title: Programmes and Configuration
---

# Programmes and Configuration

One Aurora installation serves many programmes. Each organisation shapes Aurora through settings rather than code.

## Overview

A **programme** is a separate space on the installation: a project, a business unit or a partner organisation. Programmes can be nested: an organisation can sit at the top, with its programmes underneath.

Each programme has its own:

- profile fields (what is asked when someone registers or is added);
- courses and content;
- users and their roles;
- centres, batches and academic years;
- rules, templates and appearance settings.

Access can be restricted to a programme's members when needed.

**Who uses it:** the Organisation Admin.

## Features

### 1. Create and manage programmes

- Create a programme with a name, description, image, ordering and parent (if nested).
- Set the programme's status: **active**, **inactive** or **archived**. Inactive and archived programmes are hidden from learners and cannot take new registrations.
- Link the programme to its content setup: the content channel and the content categories (framework) it uses.
- Choose the domains (web addresses) from which the programme is offered. A learner who opens that address sees only the programmes offered there.

### 2. Custom profile fields

- Add fields for users (per role), for centres and batches, and for batch membership.
- **Field types:** text, number, single choice (radio), drop-down, multiple choice (checkbox), date, file and structured data.
- **Field properties:** label, required, editable after creation, multi-select with a maximum number of selections, display order.
- **Option lists:** fixed lists, or lists that depend on another field (for example, the district list depends on the selected region).
- **Forms** arrange the fields for each purpose: registering a learner, adding an instructor, creating a centre, creating a batch.

*Example:* a skilling programme asks for trade and years of experience; a school programme asks for grade.

### 3. Location hierarchy

- The organisation defines its own location levels and names them (for example region → district → town, or state → district → block → village).
- Each level is a list of places, each linked to its parent place.
- Users and centres are tagged with their location. Admin area limits and reports use these tags.

### 4. Roles and permissions

- Rename the generic roles to match the organisation's terms.
- Decide what each role can do and see. See [Roles and Permissions](../2_roles-and-permissions.md).
- Define admin levels and create admin roles for each.

### 5. Configurable programme rules

Each programme sets its own rules. Admins change them in settings, without any code changes. Some of the rules a programme can configure:

| Rule | What can be configured | Default |
|---|---|---|
| Attendance counting | How session attendance adds up to daily attendance | Present in any session that day counts as present for the day |
| Attendance correction window | How many days back attendance can be changed | 15 days |
| Certificates | A default template for the programme, and optionally one per course | Programme default template |
| Pass mark | The score needed to pass, per assessment or course | 40% |
| Self-registration | Whether people can register themselves, with OTP verification and optional approval | Allowed for learners, with OTP, no approval |
| Academic years | Whether the programme organises its work by academic year | Used |

Every configurable setting, with its level and default, is listed in the [Configuration Catalogue](../6_configuration-catalogue.md).

### 6. Appearance and app behaviour

Per programme (and per domain), the organisation sets:

- logo, images, colours, about text and contact details;
- whether sign-up and sign-in are shown, and the landing page;
- which menu items appear in the learner app;
- whether new registrations need approval before access;
- whether learners must complete their profile before continuing.

## Workflow: setting up a new programme

1. The Organisation Admin creates the programme and sets its details and domain.
2. They link the content channel and categories.
3. They add the programme's profile fields and arrange them into forms.
4. They review role names and permissions, and set the rules.
5. If the programme runs in academic years, they create the first academic year (see [Centres, Batches and Academic Years](./3_centres-batches-and-academic-years.md)).
6. They create centres and batches, or delegate that to area admins and centre heads.
7. They add instructors and learners, or open self-registration.

## Business rules

- Programme names are unique on the installation.
- A user can belong to several programmes. Their status (active, inactive, pending approval, archived) is held per programme.
- A role belongs to a programme or is shared across the installation.
- Everything a user does is recorded against the programme they are working in.

:::info To confirm
- **Location levels:** fully configurable per organisation (proposed default). The current release uses fixed location levels.
- **Programme switching:** whether learners can enrol themselves in additional programmes from the learner app.
- **Programme type:** whether a programme is marked as a learner programme or a volunteer programme. Volunteer programmes typically need registration approval, registration on behalf of an organisation (the organisation registers first, then its members), and surveys.
- **Required courses for staff:** using a programme for workplace learning, where staff are assigned required courses and their managers track completion.
:::
