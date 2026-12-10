---
sidebar_position: 5
title: End-to-End Workflows
---

# End-to-End Workflows

These journeys show how Aurora's capabilities work together. Each step links to the module that describes it in detail.

## 1. Launching a new programme

**Actors:** Organisation Admin, Area Admins, Centre Heads

1. The Organisation Admin creates the programme, sets its web address and branding, and links its content categories. ([Programmes and Configuration](./modules/1_programmes-and-configuration.md))
2. They add the programme's profile fields and forms, and review role names, permissions and rules.
3. They create the active academic year. ([Centres, Batches and Academic Years](./modules/3_centres-batches-and-academic-years.md))
4. They set up the location list, or import it.
5. They create area admins, who create centres, batches, centre heads and instructors in their areas.
6. The programme is opened for learner registration, or instructors add learners.

## 2. A learner joins and starts learning

**Actors:** Learner

1. The learner opens the programme's web address or mobile app and registers with mobile OTP. ([Users, Registration and Access](./modules/2_users-registration-and-access.md))
2. If the programme needs approval, an admin or instructor approves them and assigns them to a batch.
3. The learner signs in and sees the courses assigned to their batch. ([Learning Apps](./modules/6_learning-apps.md))
4. They open a course and play content. Progress is recorded as they go, even offline. ([Progress and Certificates](./modules/10_progress-and-certificates.md))
5. They see upcoming sessions in their timetable and join online sessions from the app.

## 3. Creating and publishing a course

**Actors:** Content Creator, Content Reviewer

1. The creator uploads content and builds a course outline in the workspace. ([Content Creation and Publishing](./modules/4_content-creation-and-publishing.md))
2. They build the course's question sets. ([Question Bank and Assessments](./modules/5_question-bank-and-assessments.md))
3. They tag everything with categories and attach a certificate template to the course.
4. They submit the course for review. Reviewers are notified. ([Notifications](./modules/11_notifications.md))
5. A reviewer previews it and sends it back with comments, or publishes it.
6. Once published, the course is available to learners in the programme.

## 4. A week in a batch

**Actors:** Instructor, Learners

1. The instructor schedules a weekly session for their batch, with topics from the learning plan. ([Sessions and Scheduling](./modules/7_sessions-and-scheduling.md), [Learning Plan](./modules/8_learning-plan.md))
2. Learners are notified and see the session in their timetable.
3. **In-person session:** the instructor marks attendance in the instructor portal. **Online session:** attendance is captured from the meeting automatically, and the instructor reviews it. ([Attendance](./modules/9_attendance.md))
4. Daily attendance for each learner is worked out from the day's sessions.
5. After teaching, the instructor marks the session's topics complete for the batch.
6. If attendance was marked wrongly, the instructor corrects it within the correction window.

## 5. Running a shared session for several centres

**Actors:** Centre Head or Instructor

1. They choose several batches from different centres that study the same subject and level.
2. Aurora checks for timetable clashes and creates one online session for all of them.
3. Each batch sees the session in its timetable.
4. Attendance is captured per learner, and each batch's daily attendance is updated.

## 6. Assessments, before and after

**Actors:** Instructor, Learners

1. At the start of the period, learners take the "before" test, online or on paper.
2. For paper tests, the instructor enters marks or uploads answer-sheet photos and approves the evaluated marks. ([Question Bank and Assessments](./modules/5_question-bank-and-assessments.md))
3. At the end of the period, learners take the "after" test.
4. The instructor and admins compare before-and-after scores per learner and batch.

## 7. Completing a course and earning a certificate

**Actors:** Learner

1. The learner completes every content item and passes every assessment in the course.
2. Aurora marks the course complete and issues the certificate with the course's template. ([Progress and Certificates](./modules/10_progress-and-certificates.md))
3. The learner is notified, and views or downloads the certificate from their profile.

## 8. Following up on a programme

**Actors:** Admins, data teams

1. Every action in the journeys above is published as an event and added to the reporting database. ([Reporting](./modules/12_reporting.md))
2. Admins use dashboards to follow registrations, attendance, session coverage, learning progress, assessment results and certificates by programme, location, centre and batch.
3. They act on what they see, for example following up with centres where attendance is low.

## 9. A learner moves to another batch

**Actors:** Instructor or Centre Head

1. The instructor moves the learner to a new batch. ([Centres, Batches and Academic Years](./modules/3_centres-batches-and-academic-years.md))
2. The old membership is kept as **reassigned**, so past attendance and results stay with the old batch's history.
3. The learner now sees the new batch's sessions and courses.
