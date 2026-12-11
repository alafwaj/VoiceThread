# 3. Development Process

## 3.1 Our Agile method

We used Scrum in three sprints, one per course deliverable: two of about a month and a final sprint of ten days, with a Kanban board on GitHub Projects to track the work. The instructor was the Product Owner, and the Scrum Master rotated every sprint so each of us could try the role: Amin in Sprint 1, Yaqoob in Sprint 2 and Omar in Sprint 3. The other members were the development team.

| Event | How we ran it |
|---|---|
| Sprint planning | At the start of each sprint the Scrum Master split the deliverable into cards, and the team agreed an owner, a branch and a reviewer for each one. From Sprint 2 the plan was written in a "who does what" document and in the planning minutes. |
| Stand-ups | At least twice a week, in person or on a Discord call, 15 to 30 minutes. Each member said what they had done, what they would do next and what was blocking them. The note-taker recorded it in the stand-up log, and from Sprint 2 we took a photo as proof. |
| Sprint review | In Sprints 1 and 2 the work was reviewed through pull request reviews and the last stand-up rather than a separate meeting. In Sprint 3 the review was a Microsoft Teams call on 11 December with five of the six members, where we went through the state of every section and agreed the last tasks (`docs/process/sprint-3/review.md`). |
| Retrospective | At the end of each sprint we collected what went well, what went badly and what to change. In Sprint 2 each member sent written notes on 17 November, and the changes were carried into the next sprint's plan (section 3.4). In Sprint 3 the retrospective was part of the review call on 11 December, and each member sent their three answers afterwards (`docs/process/sprint-3/review.md`). Most named the same problem, work arriving in the last days, and the same fix: our own deadline well before the real one, and regular stand-ups. |

A card was done when its work was merged into `main` through a pull request that another member had reviewed, and the card was moved to Done.

## 3.2 How each sprint went

| | Sprint 1 | Sprint 2 | Sprint 3 |
|---|---|---|---|
| Dates | 8 to 16 October | 17 October to 17 November | 2 to 11 December |
| Scrum Master | Amin | Yaqoob | Omar |
| Goal | Assignment 1: requirements, initial design, wireframes and backlog | Assignment 2: architecture report, UML, high-fidelity design, ethics statement, and the working website | Final report, testing with real users, and documentation |
| Planning | No single planning meeting. The work was agreed over six early meetings, and the Scrum Master assigned one package to each member on 11 October. | Planning meeting on 10 November with an owner, branch and reviewer for every deliverable, and a folder pull request merged first. | Sprint started on 2 December, when Sprint 2 was graded, with the plan sent to the team that day. Planning meeting on 3 December with five of the six members (Rayyan was absent), board and folders set up on 4 December. |
| Stand-ups | 8 (the first 6 written from memory) | 5, each with a photo | None recorded. Two meetings with a photo: planning in person on 3 December and the review on a Teams call on 11 December (Rayyan absent from both) |
| Cards | 15 planned, 15 done | 22 document cards and 17 website cards, all done | 29 planned, 15 done by the morning of 11 December, Discover (B-19) dropped |
| Pull requests merged | 21 | 21 | 16 by the morning of 11 December |
| What happened | All five packages were merged on 12 October, the last day. Until 11 October only one member had pushed anything. | The class diagram was merged on 10 November so the other diagrams could use its names. Most other work was merged on 17 November, the last day. The website was built on 15 and 16 November. | The first pull request was merged on 5 December, the fourth day. The folders, requirements and class diagram went first, and 15 more pull requests followed in six days. 13 of the 16 had a review before they were merged. User testing ran on the last day, in a shorter form than planned. |

The pattern in all three sprints was the same: the plan was clear, but most work stayed on members' own computers and reached GitHub in the last days. Sprint 3 improved on both: the plan went out on its first day and work reached GitHub from day 4, and most pull requests were reviewed. But it was also the shortest sprint, ten days, and without stand-ups several sections still arrived on the last day. The numbers are in section 3.5 and in full in `docs/process/sprint-3/metrics.md`.

## 3.3 Roles and how well they worked

The rotating Scrum Master worked well for learning, because each of us saw the sprint from the organiser's side once. It also meant each sprint started with someone new to the role, who had to learn the records and the board while running the sprint.

- Sprint 1 (Amin): Amin set up the repository, the board, the contribution guide and every process template, which is why he has 46 of the team's 68 commits in Sprint 1. Because he set the structure early, the later sprints could copy it. The cost was that the process records depended on one person.
- Sprint 2 (Yaqoob): Yaqoob ran a real planning meeting, kept the stand-up log with photos and wrote the velocity analysis. In the sprint review he noted that assigning work, answering repeated questions and chasing reviews took much of his time, and that agreed work was often not committed until the last days, even after reminders.
- Sprint 3 (Omar): Omar used the lessons from the first two sprints: the plan named the branch, files, commit messages and reviewer for every task, the board was cleaned before the sprint, and the dependencies were merged first (section 3.4). The reviews worked better than before: 13 of the 16 pull requests had a review before they were merged, against about half in Sprints 1 and 2, and the work was spread more evenly (four members made between 8 and 14 commits). The plan went out on 2 December, the day the sprint started, and each member's tasks were gone through at the planning meeting the next day. The weak point was keeping track during the sprint. The stand-ups the plan asked for did not happen: the team met only for planning and the review, and coordinated in WhatsApp in between, which gave the Scrum Master less warning when a section was late. The user testing that the sprint goal asked for only happened on the last day, with three people and no timing.

Development roles followed each member's strengths and stayed fairly stable across the sprints. Amin led the code, Yaqoob the architecture and process records, Omar the requirements and class diagram, Yousif the user stories, sequence diagram and testing, Rayyan the wireframes and design, and Layla the backlog, ethics and burndown. This made each person the expert on their part, but it also meant a card was often blocked until one particular person finished.

The Product Owner role was the weakest. We did not send our questions to the instructor in Sprint 1 (the card was removed on 12 October), and no Product Owner feedback was recorded in Sprint 2, so we made product decisions such as dropping Discover ourselves.

## 3.4 Challenges with Agile and how we dealt with them

| Challenge | Where it showed | What we did |
|---|---|---|
| Work was kept local and committed at the end | Sprint 1: only one member had pushed by 11 October. Sprint 2: most pull requests merged on 17 November. | Sprint 2 asked for presentable work by stand-up 3. Sprint 3 set a draft date of 6 December, two days before reviews, and the first sections were merged on 5 and 6 December. This helped, but with only ten days and no stand-ups, half of the cards were still open on the last morning. |
| Exams and assignments in other courses | Impediment 4 in Sprint 1 and the Sprint 2 velocity analysis | The Sprint 2 velocity analysis proposed a lighter load in exam weeks. By Sprint 3 the website was already built, so the remaining work is testing and writing, split into small sections with their own deadlines. |
| Work that had to be done in order | Sprint 2: the sequence and component diagrams needed the class diagram's names first. | The class diagram was put first with a "merged by day 3" target. In Sprint 3, the requirements and class diagram changes went first for the same reason. |
| Reviews missing or late | Half of the pull requests in Sprints 1 and 2 were merged without a review (metrics). Finished work waited for review on the last day of Sprint 2. | Fixed review pairs from Sprint 2, a review-assignee scheme agreed at Sprint 2 stand-up 5, and a "review within a day" rule in Sprint 3. This worked: 13 of the 16 Sprint 3 pull requests had a review before they were merged, and the median first review came 0.8 hours after the pull request was opened. |
| The board did not match the work | The 17 website cards stayed in To do for three weeks after the code was merged. | The Sprint 3 Scrum Master moved them before the sprint and asked for "Closes #card" in every pull request so the card moves by itself. Not every pull request did this, so some finished cards stayed open, and the Sprint 3 burndown counts a card as done on the day its pull request was merged instead. |
| Records written late or not at all | Sprint 1 meetings written from memory; Sprint 2 stand-ups 2 and 3 committed days later; no Sprint 3 stand-ups recorded | Sprint 2 and 3 asked the note-taker to commit the log and photo on the same day. In Sprint 3 we met only twice, so this rule had nothing to record. Fixed stand-up days in the calendar from the first week would be our next change. |
| The design changed while building | Likes, listens, notifications and search were in Rayyan's high-fidelity design but not in the requirements. | We updated the requirements (FR-26 to FR-32) and the class diagram in Sprint 3 and recorded the change, instead of leaving the documents out of date. |

## 3.5 Metrics

Every number below comes from GitHub, and `docs/process/sprint-3/metrics.md` gives the commands that produce them. Sprint 3 is counted up to the morning of 11 December.

| | Sprint 1 | Sprint 2 | Sprint 3 |
|---|---|---|---|
| Pull requests merged | 21 | 21 | 16 |
| Merged without a review from another member | 11 | 10 | 3 |
| Median time from opening to the first review | 0.6 hours | 2.4 hours | 0.8 hours |
| Median time from opening to merging | 0.2 hours | 0.8 hours | 10.1 hours |
| Commits | 68 | 57 | 53 |
| Cards planned and done | 15 of 15 | 39 of 39 | 15 of 29 by 11 December |

Commits per member:

| Member | Sprint 1 | Sprint 2 | Sprint 3 | Total |
|---|---|---|---|---|
| Amin | 46 | 12 | 14 | 72 |
| Yaqoob | 7 | 25 | 2 | 34 |
| Omar | 6 | 9 | 8 | 23 |
| Yousif | 3 | 5 | 12 | 20 |
| Rayyan | 3 | 3 | 11 | 17 |
| Layla | 3 | 3 | 6 | 12 |
| Team | 68 | 57 | 53 | 178 |

![Sprint 3 burndown](../process/sprint-3/burndown/burndown.png)

*Figure 3.1. Sprint 3 burndown: cards not done at the end of each day. The data is in `docs/process/sprint-3/burndown`.*

What the numbers show:

- The work became more even. In Sprint 1 one member made 46 of the 68 commits. In Sprint 3 four members made between 8 and 14 each.
- Reviews became the normal path to `main`. About half of the pull requests in Sprints 1 and 2 had no review, against 3 of 16 in Sprint 3. Pull requests stayed open longer (a median of 10 hours against under one), because reviewers read them before merging. Amin and Yousif gave 10 of the 13 Sprint 3 reviews, so reviewing still depended on two people.
- The timing did not improve. In every sprint most pull requests were merged in the last days, and the Sprint 3 burndown still had 14 of its 29 cards open on the morning of the last day. Velocity in cards per sprint is not a fair comparison, because the sprints were different lengths and the cards were different sizes, which is why we look at when work was merged rather than how much.
- Commits are not effort. Amin's Sprint 1 count includes the whole repository setup, and his Sprint 2 count holds the whole website in two pull requests.

## 3.6 Tools

| Tool | What we used it for |
|---|---|
| GitHub repository | All documents and code, one branch per task (`name/short-task`), commit messages starting with a type such as `docs:` or `feat:` |
| Pull requests | Every change reached `main` through a pull request with a reviewer, and the review comments are our record of peer review |
| GitHub Projects board | The Kanban board (To do, In progress, In review, Done), with milestones for each sprint, and screenshots at the start, middle and end of Sprints 1 and 2 (none were taken in Sprint 3) |
| Discord and WhatsApp | Discord for online stand-ups and working sessions, WhatsApp for quick messages and reminders |
| Figma | Wireframes and the high-fidelity design |
| Mermaid | UML diagrams written as text in the repository, so GitHub draws them and changes show in the pull request |
| Node.js, React, Express, SQLite | The website and its automated API tests (`node --test`) |
| AI assistants | Allowed by the course. We used them to help draft and check documents and code, and `CLAUDE.md` in the repository tells them our conventions. Their output went through the same branches and pull requests as everything else. |
