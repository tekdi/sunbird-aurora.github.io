---
sidebar_position: 6
title: Configuration Catalogue
---

# Configuration Catalogue

Everything an organisation can change without writing code. The **Level** column says where the setting is held: the whole installation, the organisation, or each programme.

## Identity and access

| Setting | Level | Default | Described in |
|---|---|---|---|
| Role display names | Organisation | Learner, Instructor, Centre Head, Content Creator, Content Reviewer, Admin | [Roles and Permissions](./2_roles-and-permissions.md) |
| Permissions per role | Programme | Default matrix | [Roles and Permissions](./2_roles-and-permissions.md#permission-matrix-default) |
| Admin levels and their names | Organisation | One level (Organisation Admin) | [Roles and Permissions](./2_roles-and-permissions.md#admin-levels) |
| Self-registration allowed | Programme | Yes, learners only | [Users](./modules/2_users-registration-and-access.md) |
| OTP required for self-registration | Programme | Yes | [Users](./modules/2_users-registration-and-access.md) |
| OTP length and validity | Installation | 6 digits, 10 minutes | [Users](./modules/2_users-registration-and-access.md) |
| Country code and mobile format | Installation | Set at installation | [Users](./modules/2_users-registration-and-access.md) |
| Approval after registration | Programme | No | [Users](./modules/2_users-registration-and-access.md) |
| Guardian consent age | Programme | Not used | [Users](./modules/2_users-registration-and-access.md) |
| Single sign-on provider | Organisation | None | [Users](./modules/2_users-registration-and-access.md) |
| Session idle time-out | Installation | 30 minutes | [Non-Functional](./7_non-functional-requirements.md) |

## Programme structure

| Setting | Level | Default | Described in |
|---|---|---|---|
| Programmes and sub-programmes | Organisation | None | [Programmes](./modules/1_programmes-and-configuration.md) |
| Web addresses per programme | Programme | None | [Programmes](./modules/1_programmes-and-configuration.md) |
| Custom profile fields and forms | Programme | Core fields only | [Programmes](./modules/1_programmes-and-configuration.md#2-custom-profile-fields) |
| Location levels and names | Organisation | One level | [Programmes](./modules/1_programmes-and-configuration.md#3-location-hierarchy) |
| Academic years used | Programme | Yes | [Centres and Batches](./modules/3_centres-batches-and-academic-years.md) |
| Centre heads may create centres | Programme | No | [Centres and Batches](./modules/3_centres-batches-and-academic-years.md) |
| Centre types | Programme | Regular, Remote | [Centres and Batches](./modules/3_centres-batches-and-academic-years.md) |
| Extra membership statuses | Programme | None | [Centres and Batches](./modules/3_centres-batches-and-academic-years.md) |

## Content and assessments

| Setting | Level | Default | Described in |
|---|---|---|---|
| Content channel | Programme | Set at creation | [Content](./modules/4_content-creation-and-publishing.md) |
| Content categories (framework) | Programme | Set at creation | [Content](./modules/4_content-creation-and-publishing.md#3-categories) |
| Review notifications | Programme | On | [Content](./modules/4_content-creation-and-publishing.md) |
| Attempts allowed | Assessment | 1 | [Assessments](./modules/5_question-bank-and-assessments.md) |
| Pass mark | Course or assessment | 40% | [Assessments](./modules/5_question-bank-and-assessments.md) |
| Automatic answer-sheet evaluation | Assessment | Off | [Assessments](./modules/5_question-bank-and-assessments.md) |

## Sessions and attendance

| Setting | Level | Default | Described in |
|---|---|---|---|
| Daily attendance rule | Programme | Present in any session = present for the day | [Attendance](./modules/9_attendance.md) |
| Correction window | Programme | 15 days | [Attendance](./modules/9_attendance.md#4-corrections) |
| Allowed attendance values | Programme | Present, Absent | [Attendance](./modules/9_attendance.md) |
| Minimum sessions to mark per day | Programme | 1 | [Attendance](./modules/9_attendance.md) |
| Record instructors' own attendance | Programme | Off | [Attendance](./modules/9_attendance.md) |
| Capture location and photo | Programme | Off | [Attendance](./modules/9_attendance.md) |
| Attendance bands | Programme | Low below 33%, high above 66% | [Attendance](./modules/9_attendance.md) |
| Automatic online attendance | Programme | On | [Attendance](./modules/9_attendance.md#3-automatic-capture-for-online-sessions) |
| Online meeting provider | Installation | Zoom | [Sessions](./modules/7_sessions-and-scheduling.md) |
| Repeating-session horizon | Programme | End of academic year | [Sessions](./modules/7_sessions-and-scheduling.md) |

## Certificates and notifications

| Setting | Level | Default | Described in |
|---|---|---|---|
| Default certificate template | Programme | Set at creation | [Certificates](./modules/10_progress-and-certificates.md) |
| Certificate template per course | Course | Optional | [Certificates](./modules/10_progress-and-certificates.md) |
| Certificate validity | Programme | No expiry | [Certificates](./modules/10_progress-and-certificates.md) |
| Notification templates | Organisation, overridable per programme | Standard set | [Notifications](./modules/11_notifications.md) |
| SMS provider | Installation | Chosen at installation | [Notifications](./modules/11_notifications.md) |
| Email server | Installation | Set at installation | [Notifications](./modules/11_notifications.md) |

## Appearance and languages

| Setting | Level | Default | Described in |
|---|---|---|---|
| Logo, images, colours | Programme | Aurora defaults | [Programmes](./modules/1_programmes-and-configuration.md#6-appearance-and-app-behaviour) |
| About text and contact details | Programme | Empty | [Programmes](./modules/1_programmes-and-configuration.md#6-appearance-and-app-behaviour) |
| Landing page, sign-up and sign-in buttons | Programme | Shown | [Programmes](./modules/1_programmes-and-configuration.md#6-appearance-and-app-behaviour) |
| Learner app menu items | Programme | All | [Learning Apps](./modules/6_learning-apps.md) |
| Interface languages | Installation | English | [Non-Functional](./7_non-functional-requirements.md#languages-and-accessibility) |
| Time zone | Installation | Set at installation | [Non-Functional](./7_non-functional-requirements.md) |
