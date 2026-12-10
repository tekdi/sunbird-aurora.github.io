---
sidebar_position: 2
title: Users, Registration and Access
---

# Users, Registration and Access

People join Aurora by registering themselves or by being added by someone else. They sign in once and choose the programme and role they want to work in.

## Overview

**Who uses it:** everyone. Learners register themselves. Instructors, centre heads and admins add other people.

## Features

### 1. Learner self-registration with OTP

- Learners reach registration through a **programme-specific registration link** shared by the programme team, or by finding the programme on the portal and choosing to join.

- The learner enters a mobile number and receives a one-time password (OTP) by SMS.
- After the OTP is verified, the learner fills in the programme's registration form, including their location. The location places them in an area, so the right admins can see and approve them.
- The verified mobile number cannot be changed during registration.
- The verification is valid for a limited time (30 minutes by default) and for one registration.
- A captcha protects the OTP request from automated abuse.

### 2. Adding people

- Instructors add learners to their batches. Centre heads add instructors. Admins add anyone within their area.
- The form shown depends on the role being added (each role can have its own profile fields).
- The platform suggests a unique username.
- Login details are sent to the new user by SMS or email, using the programme's notification template.
- An existing user can be added to another programme or given another role without creating a new account.

### 3. Sign-in

- Sign in with username (or mobile number) and password.
- Passwords are encrypted in the browser before they are sent.
- A captcha protects sign-in from automated attempts, and repeated failures are throttled.
- Organisations can add single sign-on with their own identity provider. The first sign-in creates the person's account automatically. An admin then gives them a programme and role; until then they can sign in but have no role to work in.

### 4. Choosing the programme and role

After signing in, a person who belongs to more than one programme, or holds more than one role, chooses where to work. The apps then show only what that role can do in that programme. They can switch at any time.

### 5. Registration approval

When a programme requires approval, new registrations wait as **Pending**.

- The admin or lead for the person's location area reviews each registration and approves or rejects it.
- They see counts of registered, approved and rejected people in their area.
- Approved people become **Active**. Rejected people are told and cannot use the programme.

### 6. Password management

- **Forgot password:** the user identifies their account, receives an OTP on the registered mobile number, verifies it and sets a new password.
- **Reset password:** a signed-in user changes their password by entering the old one.
- **Admin reset:** an admin sends a password-reset link to a user in their area.

### 7. Profiles

- Users view and edit their profile, within the fields the programme marks as editable.
- Learners see their programmes, courses and certificates on their profile.

### 8. User status

| Status | Meaning |
|---|---|
| **Active** | Can sign in and use the programme |
| **Pending** | Registered, waiting for approval (if the programme requires it) |
| **Rejected** | Registration was reviewed and refused |
| **Inactive** | Temporarily blocked from the programme |
| **Archived** | Removed from the programme; history is kept for reporting |

Status is held per programme, so a person can be active in one programme and archived in another.

## Workflow: learner self-registration

1. The learner opens the programme's learner portal and chooses **Register**.
2. They enter their mobile number and complete the captcha. Aurora sends an OTP.
3. They enter the OTP. Aurora verifies it and issues a short-lived registration pass.
4. If accounts already exist for that mobile number, Aurora lists them so the learner can sign in instead.
5. The learner fills in the registration form (the programme's profile fields) and chooses a password.
6. Aurora creates the account as a **Learner** in that programme. The role is always Learner for self-registration.
7. If the programme requires approval, the status is **Pending** until an area admin or lead approves or rejects it. Otherwise it is **Active** and the learner is signed in.
8. A welcome notification is sent.

## Business rules

- Self-registration always creates the **Learner** role. Other roles can only be created by someone allowed to create them.
- One OTP verification registers one account.
- OTPs expire (10 minutes by default) and only a limited number of attempts is allowed.
- Usernames are unique on the installation.
- A mobile number can be shared by several accounts (for example siblings who share a phone), but each account has its own username.
- For learners under the age the programme sets, a parent's or guardian's contact and consent can be required.

## Configuration

| Setting | Default |
|---|---|
| Self-registration allowed | Yes, for learners |
| OTP required for self-registration | Yes |
| OTP length and validity | 6 digits, 10 minutes |
| Country code and mobile number format | Set per installation |
| Approval required after registration | No |
| Single sign-on provider | None |
| Guardian consent age | Not used |

:::info To confirm
- **OTP sign-up in v1:** confirm it ships in version 1.
- **Email OTP:** whether email can be used instead of mobile for OTP.
:::
