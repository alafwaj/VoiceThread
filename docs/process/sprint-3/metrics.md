# Metrics across the three sprints

Every number here comes from GitHub: the commits on `main`, the merged pull requests and the board. The commands that produce them are at the end, so anyone can check them. The Sprint 3 numbers were taken on the morning of 11 December and cover the 16 pull requests merged by then (#141 to #163). This pull request (#148) is not counted in them.

The sprints are counted by the dates the work was merged:

| Sprint | Dates | Deliverable |
|---|---|---|
| Sprint 1 | 8 to 16 October 2026 | Assignment 1: requirements, design, backlog |
| Sprint 2 | 17 October to 17 November 2026 | Assignment 2: architecture, UML, high-fidelity design, ethics, and the website |
| Sprint 3 | 2 to 11 December 2026 | Final report, testing and documentation |

Sprint 2 was planned to end on 13 November, but its last pull requests were merged on 17 November, so its work is counted up to that day. Sprint 3 started on 2 December, the day Sprint 2 was graded and the Sprint 3 plan was sent. Nothing was committed or merged between 18 November and 2 December.

## Commits per member

A commit is counted once, for the person who wrote it. Pull requests that were squash merged are counted by the commits inside them, so a member who made 8 commits on their branch gets 8 even if `main` shows one.

| Member | Sprint 1 | Sprint 2 | Sprint 3 | Total |
|---|---|---|---|---|
| Amin | 46 | 12 | 14 | 72 |
| Yaqoob | 7 | 25 | 2 | 34 |
| Omar | 6 | 9 | 8 | 23 |
| Yousif | 3 | 5 | 12 | 20 |
| Rayyan | 3 | 3 | 11 | 17 |
| Layla | 3 | 3 | 6 | 12 |
| Team | 68 | 57 | 53 | 178 |

```mermaid
xychart-beta
    title "Commits per member, Sprint 1"
    x-axis [Amin, Yaqoob, Omar, Yousif, Rayyan, Layla]
    y-axis "Commits" 0 --> 50
    bar [46, 7, 6, 3, 3, 3]
```

```mermaid
xychart-beta
    title "Commits per member, Sprint 2"
    x-axis [Amin, Yaqoob, Omar, Yousif, Rayyan, Layla]
    y-axis "Commits" 0 --> 50
    bar [12, 25, 9, 5, 3, 3]
```

```mermaid
xychart-beta
    title "Commits per member, Sprint 3"
    x-axis [Amin, Yaqoob, Omar, Yousif, Rayyan, Layla]
    y-axis "Commits" 0 --> 50
    bar [14, 2, 8, 12, 11, 6]
```

Sprint 3 is the most even of the three sprints. Four members made between 8 and 14 commits, where in Sprint 1 one member made 46 of the 68.

Commits are not the same as effort. Amin's Sprint 1 count includes setting up the repository, the guides and the process records, and his Sprint 2 count includes the whole website in two pull requests (#104 and #105). Some members also made one large commit where others made several small ones.

## Pull requests and reviews

| Member | Merged, Sprint 1 | Merged, Sprint 2 | Merged, Sprint 3 | Reviews given, Sprint 1 | Reviews given, Sprint 2 | Reviews given, Sprint 3 |
|---|---|---|---|---|---|---|
| Amin | 13 | 4 | 5 | 5 | 5 | 5 |
| Yaqoob | 3 | 12 | 1 | 4 | 0 | 0 |
| Omar | 1 | 1 | 3 | 2 | 5 | 1 |
| Yousif | 1 | 2 | 1 | 1 | 1 | 5 |
| Rayyan | 1 | 1 | 4 | 1 | 0 | 0 |
| Layla | 2 | 1 | 2 | 1 | 1 | 2 |
| Team | 21 | 21 | 16 | 14 | 12 | 13 |

"Reviews given" counts the pull requests of other members that a member reviewed on GitHub. Automatic Copilot reviews are not counted. In Sprint 3 Rayyan also checked #147 and #150 in comments and merged #147, but did not submit a GitHub review, so they are not counted here.

| | Sprint 1 | Sprint 2 | Sprint 3 |
|---|---|---|---|
| Pull requests merged | 21 | 21 | 16 |
| Merged without a review from another member | 11 | 10 | 3 (#147 and #150 were checked in comments, #156 was not checked) |
| Reviewed only after they were merged | 2 | 1 | 0 |
| Median time from opening to the first review | 0.6 hours | 2.4 hours | 0.8 hours |
| Median time from opening to merging | 0.2 hours | 0.8 hours | 10.1 hours |
| Longest time from opening to merging | 19 hours | 82 hours (#62, the class diagram) | 75 hours (#158, the test results) |

Sprint 3 is the first sprint where most pull requests had a review before they were merged: 13 of 16, against about half before. Pull requests also stayed open longer before merging (10 hours against under 1), because the reviewer read them instead of merging them at once. Amin and Yousif gave 10 of the 13 reviews, so the review work still sat with two people.

Half of the pull requests in the first two sprints were merged without a review. In Sprint 1 these were mostly the setup and process records Amin added on 11 and 12 October. In Sprint 2 they were the stand-up logs, the website (#104, #105) and the pull requests merged on the last day, 17 November. The reviews that did happen were fast, but most of them were on the last day of each sprint.

## Cards planned and done

| Sprint | Cards planned | Done by the end of the sprint | Done later | Dropped |
|---|---|---|---|---|
| Sprint 1 | 15 (#1 to #15) | 15, all closed by 14 October | 0 | 0 |
| Sprint 2, documents | 22 (#80 to #99 and two draft cards) | 22, from the Sprint 2 velocity analysis | 0 | 0 |
| Sprint 2, website | 17 (B-01 to B-17) | 17, built on 15 and 16 November | 0 | 0 |
| Sprint 3 | 29 (#121 to #146 and B-21 to B-24) | 15 by the morning of 11 December (see the burndown) | | B-19 |

The cards have no story points, so velocity is counted in cards, as in the Sprint 2 velocity analysis.

The 17 website cards were built in Sprint 2 but stayed in To do on the board until 4 December, and B-01 and B-02 were not on the board at all. The board therefore showed less progress than the code did. They were moved to Done at the start of Sprint 3 so these numbers are right. B-18 (search) and B-20 (reports) were also built on 15 November, ahead of plan, and B-19 (Discover) was dropped.

## Stand-ups

| Sprint | Stand-ups held | Recorded on the day |
|---|---|---|
| Sprint 1 | 8 (6 before the log started, written from memory on 11 October) | 2 |
| Sprint 2 | 5 | Stand-ups 2 and 3 were committed late, on 10 and 16 November |
| Sprint 3 | 0 (two meetings instead: planning on 3 December and the sprint review on 11 December, see `review.md`) | Both meetings have a photo or screenshot |

## How the numbers were taken

Run in the repository on a computer with the GitHub CLI.

Merged pull requests with their author, dates and reviewers:

```
gh pr list --state merged --limit 200 --json number,author,createdAt,mergedAt,reviews
```

Commits inside each merged pull request:

```
gh pr view <number> --json mergedAt,commits
```

Commits made straight on `main` (not in any pull request, and not a squash commit ending in "(#number)"):

```
git log origin/main --no-merges --format="%h|%ad|%ae|%s" --date=short
```

Cards in each sprint:

```
gh issue list --milestone "Sprint 1" --state all --json number,closedAt
```
