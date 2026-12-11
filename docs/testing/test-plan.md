# Test plan

This plan says how we check that VoiceThread does what [requirements.md](../requirements.md) asks: 32 functional requirements (FR-01 to FR-32) and 8 non-functional requirements (NFR-01 to NFR-08). The results are in [traceability.md](traceability.md).

## What we test

- **Server:** every rule the server enforces (accounts, recordings, posts, replies, follows, bookmarks, search, reports, notifications and downloads).
- **Interface:** the screens and buttons that people use, in a browser.
- **Quality:** speed (NFR-05), security (NFR-04), reliability (NFR-06), and use by new people (NFR-01).

We do not test the operating system, the browser itself, or how the app behaves with more than a few users, because the project runs locally on one computer.

## How we test

| Level | What it checks | How | Where the results are |
|-------|----------------|-----|-----------------------|
| 1. Automated API tests | The server rules, by calling the API the same way the browser does | 23 tests in `server/test/api.test.js`, run with `npm test` (Node's built-in test runner) | [traceability.md](traceability.md) |
| 2. Coverage | Which server code the automated tests run | `node --test --experimental-test-coverage` | [coverage.md](coverage.md) |
| 3. Browser tests | What a person sees and does on each screen | 68 tests, T01 to T68, run in a real Chrome browser driven by a script, at phone width (430 px) | [test-results.md](test-results.md) |
| 4. Performance check | NFR-05: the feed under 2 s and a thread of 100 replies under 3 s | `npm run perf` (script `server/scripts/measure-performance.js`) | Section 4.5 of the report |
| 5. Inspection | NFR-04 (passwords hashed) and the cleanup code behind NFR-06 | Reading the code and the automated tests that cover it | [traceability.md](traceability.md) |
| 6. User testing | NFR-01: new people can record and publish a post in under 3 minutes without help | Test cases in `uat-test-cases.md`, run with people who have never used the app | 3 people on 11 December, short version with a feedback form (see below) |

## Automated API tests

- Each test is named after the requirement it checks, for example `FR-30: reports, and only moderators can list them`.
- The tests use a temporary database and temporary folders for audio and photos, so they never touch real data. The server starts on a free port for each run.
- Recordings in the tests are short generated files. They check the rules about length, size and format, not the sound.
- The tests run in order and share one temporary database, so a test can use what an earlier test created.
- When the coverage run showed code that no test had reached, we added tests 18 to 23. We checked that these tests can fail by breaking the code on purpose in four places.

## Browser tests

- Each test has an action, an expected result, an actual result and a Pass or Fail.
- We use four test accounts and a fresh database, in Google Chrome at 430 px width.
- Error messages in the results are copied from the screen.
- A failed test is fixed and run again. Tests T14, T19 and T63 failed the first time. They were fixed in pull request #159 and passed the second time.
- T01 to T65 were run on 7 December. T66 to T68 were added on 8 December for requirements that had no test (FR-06 and FR-25).

## User testing

- At least 3 people who have never used VoiceThread each follow the test cases in `uat-test-cases.md`. Test 4 is the NFR-01 check: record and publish a post in under 3 minutes, without help.
- Each person is told what we record, that they can stop at any time, and that their account and recordings will be deleted afterwards.
- For every person we write down the tasks, the time each task took, the problems and what we fixed.
- **Status:** on 11 December three people outside the team used the website and answered an anonymous online form instead of the full script. The tasks were not timed, so [traceability.md](traceability.md) gives NFR-01 as "Partly tested". The results are in Section 5 of the final report.

## What counts as a pass

- An automated test passes when every check in it holds. All tests must pass before a pull request is merged.
- A browser test passes when the actual result matches the expected result.
- A requirement is **Passed** when every part of it has a test or check that passed. Other results are **Passed after fix**, **Partly tested** (some parts have no test) and **Not tested**. We never write a result that we did not get.

## Who does what

| Part | Who |
|------|-----|
| Test plan, traceability table, coverage and tests 18 to 23 | Yousif |
| Browser tests T01 to T68 and the fixes after them | Rayyan |
| User testing test cases | Layla |
| Performance script and the first 17 API tests | Amin |

## Known limits

- The browser tests used Chrome at one width, so we do not claim that Edge or other screen sizes work (NFR-02 and NFR-07).
- Coverage is measured for the server only. The interface is checked by the browser tests, which do not give a coverage number.
- Coverage shows that code ran. It does not show that the code is right, so we also use the requirement checks in [traceability.md](traceability.md).
- User testing with only a few people can show problems, but it cannot show that most users succeed.

## Schedule

| Date | What |
|------|------|
| 7 December | Browser tests T01 to T65 run; user testing planned |
| 8 December | Browser tests T66 to T68 added; coverage run; traceability table written |
| 9 December | Tests 18 to 23 committed; pull requests opened, reviewed and merged |
| 10 December | Everyone reads the final PDF |
| 11 December | Submission |
