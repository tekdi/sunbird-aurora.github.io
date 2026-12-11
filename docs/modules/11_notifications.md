---
sidebar_position: 11
title: Notifications
---

# Notifications

Aurora sends messages by SMS, email, push notification and in-app notification, using templates the programme controls.

## Overview

**Who uses it:** Admins manage templates. Everyone receives notifications.

## Features

### 1. Channels

| Channel | Used for |
|---|---|
| **SMS** | OTPs, login details, short alerts |
| **Email** | Login details, password reset, content review messages |
| **Push** | Session reminders, alerts in the mobile app |
| **In-app** | A notification list inside the apps, with read and unread status |

### 2. Templates

- Each message is a template identified by an **event** (what happened, for example "OTP sent" or "content published").
- Each template has a version per channel and per language.
- Templates contain placeholders such as `{name}` or `{otp}`, filled in when the message is sent.
- Admins create, edit and deactivate templates in the admin portal, and preview them before saving.

### 3. Delivery

- Messages are sent immediately, or queued and retried when a provider is slow or unavailable.
- Every message sent is logged with its status (sent or failed). Sensitive content such as OTPs is not stored in the log.

### 4. Standard events

| Event | Channels |
|---|---|
| OTP for registration or password reset | SMS |
| Account created, with login details | SMS, Email |
| Password reset link or confirmation | Email, SMS |
| Content submitted, published or sent back | Email |
| Session scheduled, changed or cancelled | Push, In-app |
| Certificate issued | Email, Push, In-app |
| Registration approved | SMS, Email |
| Registration rejected | SMS, Email |

## Business rules

- If a template for the user's language is missing, the programme's default language is used.
- A message is not sent if a required placeholder value is missing.
- Users receive in-app notifications only for programmes they belong to.

## Configuration

| Setting | Default |
|---|---|
| SMS provider | Chosen per installation |
| Email server and sender address | Set per installation |
| Push notifications | On, for the mobile app |
| Templates per programme | Inherit the installation's default templates, can be overridden |

:::info To confirm
- **Templates per programme:** whether each programme can override the installation's default templates (proposed default).
- **WhatsApp** as a channel is planned for the future.
:::
