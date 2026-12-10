---
sidebar_position: 8
title: Integrations
---

# Integrations

Aurora is built on Sunbird building blocks and works with common external services.

| System | What Aurora uses it for | Required |
|---|---|---|
| **Keycloak** (or a compatible identity provider) | Sign-in, tokens, single sign-on | Yes |
| **Sunbird Knowlg** | Storing, searching and serving content and courses; content categories (frameworks) | Yes |
| **Sunbird Inquiry** | Questions and question sets | Yes |
| **Sunbird editors and players** | Authoring content, courses and question sets; playing every content type | Yes |
| **Sunbird RC** | Issuing and rendering verifiable certificates | Yes, for certificates |
| **Kafka** | Carrying events from Aurora's services to reporting | Yes |
| **PostgreSQL** | Aurora's service databases and the reporting database | Yes |
| **Object storage** (for example S3 or compatible) | Uploaded files, images and answer-sheet photos | Yes |
| **Zoom** | Automatic attendance for online sessions | Optional |
| **SMS provider** (AWS SNS, Twilio, MSG91) | OTPs and SMS notifications | Yes, for OTP sign-up |
| **Email server** (SMTP) | Email notifications | Yes |
| **Firebase Cloud Messaging** | Push notifications to the mobile app | Optional |
| **Answer-sheet evaluation service** | Suggested marks for uploaded offline answer sheets | Optional |
| **reCAPTCHA** | Protecting sign-in and OTP requests | Recommended |
| **BI tools** (Superset, Metabase, Power BI) | Dashboards on the reporting database | Optional |

## Adding more integrations

Integration with other platforms and services is on the [roadmap](./10_roadmap.md), together with documented APIs and integration guides.
