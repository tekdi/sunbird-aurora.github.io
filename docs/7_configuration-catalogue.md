---
sidebar_position: 7
title: Configuration Catalogue
---

# Configuration Catalogue

Every setting, and the level it is held at. Settings are changed through Aurora's APIs, without code changes.

## Identity and access

| Setting | Level | Default | Described in |
|---|---|---|---|
| Role display names | Programme | Learner, Instructor, Centre Head, Content Creator, Content Reviewer, Area Admin, Programme Admin | [Roles and Permissions](./4_roles-and-permissions.md) |
| Permissions per role | Programme | Default matrix | [Roles and Permissions](./4_roles-and-permissions.md#permission-matrix-default) |
| Admin levels and their names | Programme | One level (Programme Admin) | [Roles and Permissions](./4_roles-and-permissions.md) |
| Self-registration allowed | Programme | Yes, for learners | [Users](./modules/2_users-registration-and-access.md) |
| OTP required for self-registration | Programme | Yes | [Users](./modules/2_users-registration-and-access.md) |
| OTP settings (length, expiry time, number of attempts) | Installation | Configurable | [Users](./modules/2_users-registration-and-access.md) |
| Country code and mobile number format | Installation | Set per installation | [Users](./modules/2_users-registration-and-access.md) |
| Approval required after registration | Programme | No | [Users](./modules/2_users-registration-and-access.md) |
| Guardian consent age | Programme | Not used | [Users](./modules/2_users-registration-and-access.md) |
| Single sign-on provider | Programme | None | [Users](./modules/2_users-registration-and-access.md) |
| Session idle time-out | Installation | Configurable | [Non-Functional](./8_non-functional-requirements.md) |

## Programme structure

| Setting | Level | Default | Described in |
|---|---|---|---|
| Programmes and sub-programmes | Installation | None | [Programmes](./modules/1_programmes-and-configuration.md) |
| Web addresses per programme | Programme | None | [Programmes](./modules/1_programmes-and-configuration.md) |
| Custom profile fields and forms | Programme | Core fields only | [Programmes](./modules/1_programmes-and-configuration.md#2-custom-profile-fields) |
| Location levels and names | Programme | One level | [Programmes](./modules/1_programmes-and-configuration.md#3-location-hierarchy) |
| Academic years used | Programme | Yes | [Centres and Batches](./modules/3_centres-batches-and-academic-years.md) |
| Centre heads may create centres | Programme | No | [Centres and Batches](./modules/3_centres-batches-and-academic-years.md) |
| Centre types | Programme | Regular, Remote | [Centres and Batches](./modules/3_centres-batches-and-academic-years.md) |
| Learners may be in more than one batch | Programme | Yes | [Centres and Batches](./modules/3_centres-batches-and-academic-years.md) |
| Extra membership statuses | Programme | None | [Centres and Batches](./modules/3_centres-batches-and-academic-years.md) |

## Content and assessments

| Setting | Level | Default | Described in |
|---|---|---|---|
| Content channel per programme | Programme | Set when the programme is created | [Content](./modules/4_content-creation-and-publishing.md) |
| Categories (framework) per programme | Programme | Set when the programme is created | [Content](./modules/4_content-creation-and-publishing.md#3-categories) |
| Notifications on submit, publish and reject | Programme | On | [Content](./modules/4_content-creation-and-publishing.md) |
| Attempts allowed | Assessment | 1 | [Assessments](./modules/5_question-bank-and-assessments.md) |
| Pass mark | Course or assessment | 40% | [Assessments](./modules/5_question-bank-and-assessments.md) |
| Automatic evaluation of uploaded answer sheets | Assessment | Off | [Assessments](./modules/5_question-bank-and-assessments.md) |
| Show results to learner immediately | Assessment | Yes | [Assessments](./modules/5_question-bank-and-assessments.md) |

## Sessions and attendance

| Setting | Level | Default | Described in |
|---|---|---|---|
| Daily attendance rule | Programme | Present in any session = present for the day | [Attendance](./modules/9_attendance.md) |
| Correction window | Programme | 15 days | [Attendance](./modules/9_attendance.md#4-corrections) |
| Allowed values for learners | Programme | Present, Absent | [Attendance](./modules/9_attendance.md) |
| Minimum sessions to mark per day | Programme | 1 | [Attendance](./modules/9_attendance.md) |
| Record instructors' own attendance | Programme | Off | [Attendance](./modules/9_attendance.md) |
| Allowed values for instructors' own attendance (when on) | Programme | Present, On leave, Half day | [Attendance](./modules/9_attendance.md) |
| Capture location and photo | Programme | Off | [Attendance](./modules/9_attendance.md) |
| Attendance bands | Programme | Low below 33%, high above 66% | [Attendance](./modules/9_attendance.md) |
| Automatic online attendance | Programme | On, for meetings created under the programme's connected provider account | [Attendance](./modules/9_attendance.md#3-automatic-capture-for-online-sessions) |
| Online meeting provider for automatic attendance | Installation | Zoom | [Sessions](./modules/7_sessions-and-scheduling.md) |
| How far ahead repeating sessions are created | Programme | End of the academic year | [Sessions](./modules/7_sessions-and-scheduling.md) |
| Default session length | Programme | 2 hours | [Sessions](./modules/7_sessions-and-scheduling.md) |

## Certificates and notifications

| Setting | Level | Default | Described in |
|---|---|---|---|
| Default certificate template | Programme | Set per programme | [Certificates](./modules/10_progress-and-certificates.md) |
| Template per course | Course | Optional | [Certificates](./modules/10_progress-and-certificates.md) |
| Default pass mark | Course | 40% | [Certificates](./modules/10_progress-and-certificates.md) |
| Certificate validity | Programme | No expiry | [Certificates](./modules/10_progress-and-certificates.md) |
| Who can re-issue certificates | Programme | Programme Admin and Area Admins | [Certificates](./modules/10_progress-and-certificates.md) |
| Templates per programme | Programme | Inherit the installation's default templates, can be overridden | [Notifications](./modules/11_notifications.md) |
| SMS provider | Installation | Chosen per installation | [Notifications](./modules/11_notifications.md) |
| Email server and sender address | Installation | Set per installation | [Notifications](./modules/11_notifications.md) |
| Push notifications | Installation | On, for the mobile app | [Notifications](./modules/11_notifications.md) |

## Appearance and languages

| Setting | Level | Default | Described in |
|---|---|---|---|
| Logo, images, colours | Programme, sub-programme or domain | Aurora defaults | [Programmes](./modules/1_programmes-and-configuration.md#6-appearance-and-app-behaviour) |
| About text and contact details | Programme, sub-programme or domain | Empty | [Programmes](./modules/1_programmes-and-configuration.md#6-appearance-and-app-behaviour) |
| Landing page, sign-up and sign-in buttons | Programme, sub-programme or domain | Shown | [Programmes](./modules/1_programmes-and-configuration.md#6-appearance-and-app-behaviour) |
| Learner app menu items | Programme | All | [Learning Apps](./modules/6_learning-apps.md) |
| Interface languages | Installation | English | [Non-Functional](./8_non-functional-requirements.md#languages-and-accessibility) |
| Time zone | Installation | Set at installation | [Non-Functional](./8_non-functional-requirements.md) |
