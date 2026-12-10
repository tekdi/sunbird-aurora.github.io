---
sidebar_position: 7
title: Non-Functional Requirements
---

# Non-Functional Requirements

How Aurora must behave, beyond what it does.

## Security and privacy

- **One identity provider** for all apps. Access tokens are short-lived and refreshed securely.
- **Every request is checked on the server** for a valid sign-in, membership of the programme it names, a role that allows the action, and the user's area.
- **Business rules are enforced on the server:** course completion, certificate issuing, scoring, attendance correction windows and role assignment never depend only on the app.
- Passwords are encrypted in the browser before they are sent and are never stored or logged in plain text.
- Sign-in and OTP requests are protected by captcha, rate limits and attempt limits.
- Personal data is kept to what each programme needs. Logs do not contain passwords, OTPs or tokens.
- Calls between Aurora's own services are authenticated.
- File uploads are limited by type and size, and only allowed for signed-in users.
- Every change to people, structure, attendance, scores and certificates records who made it and when.

## Multi-tenancy

- Every record belongs to a programme, and every query is limited to the programmes the user may see.
- One programme's data, settings, templates and branding never appear in another programme.
- A user's role and status are held per programme.

## Performance and scale

- Pages a learner uses often (home, course page, player) load in under 3 seconds on a typical mobile connection.
- Bulk actions (adding learners, marking attendance for a batch) handle a whole batch in one action.
- Reporting runs on its own database, so dashboards never slow down the apps.
- Services can be scaled out independently.

:::info To confirm
**Tested volumes** for large organisations (learners, concurrent users, sessions and attendance records per day) need to be measured and published before v1.
:::

## Availability and reliability

- Learning progress recorded offline is never lost. It is queued on the device and synced later.
- Notifications and events are retried when a provider or service is temporarily unavailable.
- Health checks are provided for every service, for monitoring and automatic restarts.

## Offline and low connectivity

- The learner apps keep working on slow connections, and sync progress when the connection returns.
- See [Learning Apps](./modules/6_learning-apps.md#working-with-poor-connectivity) for the v1 offline scope.

## Languages and accessibility

- The interface can be translated into any language, including right-to-left scripts. Translations are managed as files that can be exported and imported.
- Content can be tagged by language, and learners can filter by it.
- Certificates support non-Latin scripts.
- The apps follow WCAG 2.1 AA guidelines for contrast, keyboard use and screen readers where possible.

## Openness and deployment

- Aurora is open source and free of licence fees.
- It can be installed by an organisation on its own infrastructure, using containers.
- Database changes are delivered as versioned migrations, so any installation can be set up and upgraded reproducibly.
- Every setting is documented, and APIs will be documented for integration (see [Roadmap](./10_roadmap.md)).

:::info To confirm
The **open-source licence** for Aurora.
:::
