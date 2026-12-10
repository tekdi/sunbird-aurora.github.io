---
sidebar_position: 5
title: Question Bank and Assessments
---

# Question Bank and Assessments

Creators build question banks, quizzes and tests. Learners take them online or on paper, and their scores feed progress, completion and certificates.

## Overview

**Who uses it:** Content Creators build assessments, Reviewers publish them, Learners take them, and Instructors and Centre Heads enter or approve offline scores.

## Features

### 1. Question bank

- Create questions with several question types: multiple choice (single and multiple answer), match the following, arrange in sequence, short answer and subjective (long answer).
- Organise questions into question sets with sections.
- Set marks per question.
- Tag questions and sets with the organisation's categories.
- Question sets go through the same [review and publishing](./4_content-creation-and-publishing.md#review-and-publishing) workflow as other content.

### 2. Assessment types

| Type | Purpose |
|---|---|
| **Practice / quiz** | Inside a course, for practice |
| **Before-and-after tests** | Measure learning at the start and end of a period, per batch |
| **Standalone tests** | Taken outside a course |
| **Offline tests** | Taken on paper; scores entered later (see below) |

### 3. Taking an assessment online

- The learner opens the assessment in the player and answers the questions.
- Aurora records each attempt with the score for every question, the total score, the maximum score and the time spent.
- The learner sees their result when the assessment allows it.

### 4. Offline assessments

1. Learners answer on paper.
2. The instructor either enters marks per question, or uploads photos of the answer sheets.
3. If photos are uploaded and automatic evaluation is enabled for that assessment, Aurora sends them for evaluation and records the suggested marks and feedback.
4. Suggested marks stay hidden from learners until the instructor reviews and approves them.
5. Approved marks are recorded as the learner's attempt.

| Offline status | Meaning |
|---|---|
| Pending | Answer sheets uploaded, evaluation not finished |
| Evaluated | Suggested marks ready for review |
| Approved | Marks approved and visible |

### 5. Results

- Learners see their scores per assessment.
- Instructors see scores per learner and per batch, including before-and-after comparisons.

## Business rules

- **Scoring is done by the platform**, from the learner's answers and the question set's marks. Scores sent by an app are not trusted on their own.
- **Attempts:** each assessment sets how many attempts are allowed (one by default). When several attempts are allowed, the **best attempt** counts.
- **Passing:** an assessment is passed when the percentage score reaches its pass mark (40% by default, set per assessment or course).
- An assessment inside a course counts toward course completion only once it is passed.

## Configuration

| Setting | Default |
|---|---|
| Attempts allowed | 1 |
| Pass mark | 40% |
| Show results to learner immediately | Yes |
| Automatic evaluation of uploaded answer sheets | Off |

:::info To confirm
- **Automatic (AI) evaluation in v1:** whether automatic evaluation of answer sheets is part of v1, or offered as an optional add-on.
- **Grader role:** a separate grader role is planned after version 1.
- **Question types:** confirm the full v1 list against the question-set editor, in particular match the following and arrange in sequence.
:::
