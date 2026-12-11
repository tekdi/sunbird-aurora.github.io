---
sidebar_position: 10
title: FAQ
---

# Frequently Asked Questions

Quick answers for anyone evaluating Sunbird Aurora. Each answer links to the page with the full detail.

## About Aurora

<details>
<summary>What is Sunbird Aurora?</summary>

A free, open-source platform for running learning programmes of any size. It brings content, assessments, centres and batches, sessions, attendance, progress and certificates together in one place. See [About Sunbird Aurora](./1_about.md).

</details>

<details>
<summary>Who is it for?</summary>

Schools and colleges, NGO programmes, skilling and training providers, government programmes, and large programmes that train people at scale. See [About Sunbird Aurora](./1_about.md#who-it-is-for).

</details>

<details>
<summary>Is there a licence fee?</summary>

No. Aurora is open source and free of licence fees. You only pay for the infrastructure you run it on. See [About Sunbird Aurora](./1_about.md).

</details>

<details>
<summary>How does Aurora relate to Sunbird?</summary>

Aurora is part of the Sunbird family of Digital Public Goods. It reuses Sunbird Knowlg, inQuiry and RC for content, assessments and certificates, and adds its own services for centres, batches, sessions, attendance and programmes. See [How Aurora relates to Sunbird](./1_about.md#how-aurora-relates-to-sunbird).

</details>

<details>
<summary>When should we choose Aurora rather than Sunbird ED?</summary>

Choose Aurora when learning runs through centres, batches and instructors, with online and in-person classes and attendance, or when several programmes share one installation. Choose Sunbird ED for open, self-paced learning from a large content library. See [Choosing between Aurora, Sunbird ED and Sunbird Lern](./1_about.md#choosing-between-aurora-sunbird-ed-and-sunbird-lern).

</details>

<details>
<summary>What is not included in Aurora?</summary>

Surveys and observations, video conferencing, school or HR management (fees, admissions, payroll) and course sales. See [What Aurora is not](./1_about.md#what-aurora-is-not).

</details>

<details>
<summary>Is it used in real programmes?</summary>

Yes. Pratham and Tekdi Technologies co-created Aurora, and every capability is in daily use across Pratham's programmes in several Indian states. See [About Sunbird Aurora](./1_about.md).

</details>

## Programmes and setup

<details>
<summary>Can one installation run several programmes?</summary>

Yes. Each programme is a separate space with its own users, content, rules and branding, and one programme's data never appears in another. See [Key Concepts](./3_key-concepts.mdx).

</details>

<details>
<summary>Can each programme have its own branding and web address?</summary>

Yes. Each programme sets its own logo, colours, about text and contact details, and can be offered on its own web address. See [Programmes and Configuration](./modules/1_programmes-and-configuration.md).

</details>

<details>
<summary>Can we use our own names for roles?</summary>

Yes. Every role has an editable display name, for example "Teacher" instead of "Instructor". Renaming a role never changes what it can do. See [Roles and Permissions](./4_roles-and-permissions.md).

</details>

<details>
<summary>Can we add our own profile fields and location levels?</summary>

Yes. Programmes add their own profile fields and name their own location levels, for example state → district → block → village. See [Programmes and Configuration](./modules/1_programmes-and-configuration.md).

</details>

<details>
<summary>Do we need developers to change settings?</summary>

No. Roles, permissions, rules, forms and appearance are settings, not code. See the [Configuration Catalogue](./7_configuration-catalogue.md).

</details>

## Learners

<details>
<summary>How do learners join?</summary>

Learners register themselves with their mobile number and a one-time password (OTP), or an instructor or admin adds them. A programme can require approval before access. See [Users, Registration and Access](./modules/2_users-registration-and-access.md).

</details>

<details>
<summary>Is there a mobile app?</summary>

Yes, an Android app for learners. See [Learning Apps](./modules/6_learning-apps.md).

</details>

<details>
<summary>Does it work with poor internet?</summary>

Yes. Learning progress is saved on the device and synced when the connection returns, so no progress is lost. See [Learning Apps](./modules/6_learning-apps.md#working-with-poor-connectivity).

</details>

<details>
<summary>Which languages are supported?</summary>

The interface can be translated into any language, including right-to-left scripts, and content can be tagged and filtered by language. See [Non-Functional Requirements](./8_non-functional-requirements.md#languages-and-accessibility).

</details>

<details>
<summary>How do learners get certificates?</summary>

Automatically. When a learner completes a course and passes its assessments, Aurora issues a certificate they can view and download. See [Progress and Certificates](./modules/10_progress-and-certificates.md).

</details>

## Instructors and centres

<details>
<summary>Does Aurora support both online and in-person classes?</summary>

Yes, including repeating sessions and one session shared by batches from several centres. See [Sessions and Scheduling](./modules/7_sessions-and-scheduling.md).

</details>

<details>
<summary>Can attendance be captured automatically?</summary>

Yes, for online sessions held on Zoom under the programme's connected account. Instructors mark attendance for in-person sessions. See [Attendance](./modules/9_attendance.md).

</details>

<details>
<summary>Can attendance be corrected?</summary>

Yes, within a correction window the programme sets (15 days by default). See [Attendance](./modules/9_attendance.md).

</details>

<details>
<summary>Can instructors follow a curriculum?</summary>

Yes. Learning plans set out the topics for each subject or skill, and instructors mark topics complete for each batch. See [Learning Plan](./modules/8_learning-plan.md).

</details>

## Content and assessments

<details>
<summary>Which content types are supported?</summary>

Video (including YouTube links), audio, PDF and EPUB documents, web pages and HTML packages, interactive H5P activities, and assessments. See [Content Creation and Publishing](./modules/4_content-creation-and-publishing.md).

</details>

<details>
<summary>How is content checked before learners see it?</summary>

Creators submit content for review, and nothing reaches learners until a reviewer publishes it. See [Content Creation and Publishing](./modules/4_content-creation-and-publishing.md).

</details>

<details>
<summary>Can paper tests be recorded?</summary>

Yes. Instructors enter marks or upload photos of the answer sheets, and approve the marks before learners see them. See [Question Bank and Assessments](./modules/5_question-bank-and-assessments.md).

</details>

## Data, security and reporting

<details>
<summary>Which dashboard tools can we use?</summary>

Any. Aurora publishes all activity into one reporting database that tools such as Superset, Metabase or Power BI can read. See [Reporting](./modules/12_reporting.md).

</details>

<details>
<summary>How is access controlled?</summary>

Every request is checked on the server for sign-in, programme membership, role and area. People see only their own batches, centres or area. See [Non-Functional Requirements](./8_non-functional-requirements.md#security-and-privacy).

</details>

<details>
<summary>Can we host Aurora ourselves?</summary>

Yes. Aurora can be installed on your own infrastructure, using containers. See [Non-Functional Requirements](./8_non-functional-requirements.md#openness-and-deployment).

</details>

## Getting started

<details>
<summary>How do we get in touch?</summary>

See [Contact Us](./12_contact-us.md) for who builds Aurora and how to reach us.

</details>
