# Sprint 3 Planning Minutes

Date: 3 December 2026, in person
Present: Amin, Omar, Yaqoob, Yousif, Layla
Absent: Rayyan
Proof: proof/2026-12-03-planning.jpg
Scrum Master: Omar
Product Owner: course instructor

## Sprint goal

Finish and submit the final project report: one PDF of at most 30 pages with a contents page and page numbers, the GitHub link and the demo instructions. Every section shows how VoiceThread changed from Assignment 1 to the final app. Test the app with at least 3 real users before the report is written up.

Dates: Sprint 3 runs from 2 December, the day Sprint 2 was graded and this plan was sent, to 11 December 2026. The report is due on 11 December.

## Where we started

The website was built on 15 and 16 November (pull requests #104 and #105), so Sprint 3 is mostly about testing, documentation and the report. At the start of the sprint:

- Notifications, likes and listen counts were built but not in the requirements, and notifications were listed as out of scope.
- Discover (B-19) was never built.
- The Sprint 2 product cards (B-01 to B-17) were still in To do on the board even though the code was merged.
- There were no test coverage numbers, no traceability table, no user testing, no user manual and no API documentation.

## Work assigned

| Member | Branch | Work | Cards | Reviewer |
|---|---|---|---|---|
| Omar | omar/setup-sprint-3, omar/requirements-final, omar/process | Folders, requirements and backlog changes, class diagram update, planning, stand-up log, metrics, Section 3 Development Process, Section 1 Executive Summary, sprint review, retrospective, final PDF | #121 to #130 | Rayyan |
| Amin | amin/implementation | Section 4 Implementation Highlights, API documentation, component diagram update, code comment standard | #132 to #135 | Yousif |
| Yaqoob | yaqoob/architecture-final | Section 2 Architecture and Design | #131 | Omar |
| Yousif | yousif/testing | Test plan and Section 5, coverage, traceability table, user testing with Layla | #136 to #139, B-21 (#47) | Layla |
| Rayyan | rayyan/user-manual | User manual, Section 7 Documentation Quality, demo instructions or video, fixes from user testing | #140, #142, B-22 (#48), B-23 (#49), B-24 (#50) | Layla |
| Layla | layla/ethics-final | Section 6 Ethics, user testing with Yousif, Sprint 3 burndown | #143, #144 | Amin |
| Everyone | yourname/reflection | Section 8 reflection in docs/final/reflections, and at least one real review | #145, #146 | |

Omar's folder pull request (#141) is reviewed and merged by Amin before anyone starts a file.

## Decisions

- Omar moved the finished Sprint 2 cards to Done and added the Sprint 3 cards to the board on 4 December, so the metrics are right.
- Discover (B-19) is dropped. Search, the topic pages and the follower lists already let people find new speakers, and the time goes to testing.
- Likes, listens, notifications, search, reports and the password change get requirements FR-26 to FR-31, so the testing can trace every feature to a requirement.
- Order of work: folders first, then the requirements and class diagram (#147) because the architecture, implementation and testing sections point at them. Amin's API documentation and Yousif's traceability table go early. Rayyan takes the manual screenshots after the user testing fixes. The executive summary and the PDF come last.
- Every pull request has "Closes #card" in its description and names its reviewer. Reviews happen within a day, as the Sprint 2 velocity analysis proposed.
- The note-taker commits the stand-up log and the proof photo the same day, in docs/process/sprint-3/proof, named YYYY-MM-DD-standup-N.jpg.

## Timeline

| Date | What happens |
|---|---|
| 4 December | Folders, board and requirements pull requests open |
| 4 to 6 December | Drafts of every section. Coverage and traceability done. User testing sessions booked |
| 7 December | User testing finished and written up, interface fixes agreed |
| 8 December | Every section pull request opened and reviewed. Reflections committed |
| 9 December | Everything merged. Omar assembles the PDF and checks it is 30 pages or less. Sprint review |
| 10 December | Everyone reads the PDF and sends fixes. Retrospective |
| 11 December | Submit |
