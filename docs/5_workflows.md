---
sidebar_position: 5
title: End-to-End Workflows
---

# End-to-End Workflows

These journeys show how Aurora's capabilities work together. They follow the order in which a programme usually runs: the programme is set up, content is prepared, centre heads and instructors run their batches, admins follow progress, and learners learn. Each step links to the module that describes it in detail.

## 1. Launching a new programme

**Actors:** Programme Admin, Area Admins, Centre Heads

1. The Programme Admin creates the programme, sets its web address and branding, and links its content categories. ([Programmes and Configuration](./modules/1_programmes-and-configuration.md))
2. They add the programme's profile fields and forms, and review role names, permissions and rules.
3. They create the active academic year. ([Centres, Batches and Academic Years](./modules/3_centres-batches-and-academic-years.md))
4. They set up the location list, or import it.
5. They create area admins, who create centres, batches, centre heads and instructors in their areas.
6. The programme is opened for learner registration, or instructors add learners.

## 2. Creating and publishing a course

**Actors:** Content Creator, Content Reviewer

1. The creator uploads content and builds a course outline in the workspace. ([Content Creation and Publishing](./modules/4_content-creation-and-publishing.md))
2. They build the course's question sets. ([Question Bank and Assessments](./modules/5_question-bank-and-assessments.md))
3. They tag everything with categories and attach a certificate template to the course.
4. They submit the course for review. Reviewers are notified. ([Notifications](./modules/11_notifications.md))
5. A reviewer previews it and sends it back with comments, or publishes it.
6. Once published, the course is available to learners in the programme.

## 3. Running a batch: Centre Head and Instructor

**Actors:** Centre Head, Instructor

This journey covers everything centre heads and instructors do for their batches, in the order it usually happens. Centre heads do this across the batches of their centres. Instructors do it for their own batches.

**Bringing learners into the batch**

1. They add learners to their batch, or review learners who registered themselves. Where the programme requires approval, the area admin or centre head approves pending registrations. ([Users, Registration and Access](./modules/2_users-registration-and-access.md))
2. They assign each learner to a batch. Learners then see the courses assigned to that batch. ([Centres, Batches and Academic Years](./modules/3_centres-batches-and-academic-years.md))

**Before learning starts**

3. Learners take the "before" test, online or on paper. For paper tests, the instructor enters marks or uploads answer-sheet photos and approves the evaluated marks. ([Question Bank and Assessments](./modules/5_question-bank-and-assessments.md))

**Running sessions**

4. They schedule sessions for the batch, with topics from the learning plan. Learners are notified and see the sessions in their timetable. ([Sessions and Scheduling](./modules/7_sessions-and-scheduling.md), [Learning Plan](./modules/8_learning-plan.md))
5. **Shared sessions:** when batches from several centres study the same subject and level, they can choose all of those batches. Aurora checks for timetable clashes and creates one online session that every batch sees in its timetable.
6. **Attendance:** for in-person sessions, the instructor marks attendance in the instructor portal. For online sessions, attendance is captured from the meeting automatically, and the instructor reviews it. Daily attendance for each learner is worked out from the day's sessions. ([Attendance](./modules/9_attendance.md))
7. After teaching, the instructor marks the session's topics complete for the batch.
8. If attendance was marked wrongly, they correct it within the correction window.

**Managing batch changes**

9. If a learner needs to move, they move the learner to a new batch. The old membership is kept as **reassigned**, so past attendance and results stay with the old batch's history. The learner now sees the new batch's sessions and courses. ([Centres, Batches and Academic Years](./modules/3_centres-batches-and-academic-years.md))

**After learning ends**

10. Learners take the "after" test, in the same way as the "before" test.
11. They compare before-and-after scores per learner and batch.

## 4. Following up on a programme

**Actors:** Admins, data teams

1. Every action in these journeys is published as an event and added to the reporting database. ([Reporting](./modules/12_reporting.md))
2. Admins use dashboards to follow registrations, attendance, session coverage, learning progress, assessment results and certificates by programme, location, centre and batch.
3. They act on what they see, for example following up with centres where attendance is low.

## 5. A learner's journey

**Actors:** Learner

**Joining**

1. The learner opens the programme's web address or mobile app and registers with mobile OTP, or is added by their instructor. ([Users, Registration and Access](./modules/2_users-registration-and-access.md))
2. If the programme needs approval, they wait until they are approved. They are then assigned to a batch.

**Learning**

3. The learner signs in and sees the courses assigned to their batch. ([Learning Apps](./modules/6_learning-apps.md))
4. They take the "before" test before they start learning.
5. They open a course and play content. Progress is recorded as they go, even offline. ([Progress and Certificates](./modules/10_progress-and-certificates.md))
6. They see upcoming sessions in their timetable and join online sessions from the app. Their attendance is recorded for each session.
7. They take the course's assessments and, once learning ends, the "after" test.

**Completing**

8. When the learner completes every content item and passes every assessment in the course, Aurora marks the course complete and issues the certificate with the course's template. ([Progress and Certificates](./modules/10_progress-and-certificates.md))
9. The learner is notified, and views or downloads the certificate from their profile.
