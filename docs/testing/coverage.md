# Test coverage

Test coverage shows how much of the server code runs while the automated tests run. It helps us find code that no test has reached.

## How it was measured

- **Command:** `node --test --experimental-test-coverage` through the project's test script (`npm test`), with `--test-coverage-exclude='test/**'` added so the test file itself is not counted.
- **Tests:** `server/test/api.test.js`.
- **Date:** 8 December 2026, on the code of `main` after pull request #159.
- **Node version:** v22.23.5.

Coverage is measured for the server only. The interface in `client/` is checked by the browser tests (T01 to T65 in [test-results.md](test-results.md)), which do not produce a coverage number.

## Results

| | Before (17 tests) | After (23 tests) |
|---|---|---|
| Lines | 95.96% | **99.60%** |
| Branches | 79.26% | **83.73%** |
| Functions | 90.32% | **96.77%** |

If you run the plain command without the exclude flag, Node also counts the test file itself, and the totals are 96.52% / 81.25% / 92.15% before and 99.56% / 85.52% / 97.03% after (lines / branches / functions).

All tests pass: 17 of 17 before, 23 of 23 after.

## What the first run showed, and what we did

The first run (17 tests) showed code that no test had ever run. We added six tests for the gaps that mattered, at the end of `server/test/api.test.js`:

| Gap found | Requirement | New test |
|---|---|---|
| A moderator listing open reports and resolving them was never run. The old test only checked that a normal user is refused. | FR-30 | 22 |
| Unfollowing was never run. | FR-20 | 21 |
| Profile photos (add, wrong file type, remove) were never run. The photo code had 0% of its functions covered. | FR-05 | 20 |
| The rule for usernames (3 to 30 letters, numbers, dots or underscores) was never refused in an API test. | FR-01 | 18 |
| Deleting an expired session was never run. | FR-02 | 19 |
| The code that removes the audio file when saving a post or reply fails was never run. | NFR-06 | 23 |

Test 23 makes the database step fail on purpose and checks that the user gets an error message, no audio file is left behind and no post or reply is saved.

We also checked that the new tests can fail. We broke the code on purpose in four places (no audio cleanup, unfollow doing nothing, any member allowed to resolve reports, any file type accepted as a photo). Each time exactly one new test failed. We then restored the code.

## What is still not covered

- `src/app.js` lines 44 to 46: serving the built interface. It only runs after `npm run build`, so the API tests do not reach it.
- `src/repositories/FollowRepository.js` line 15 (`findFollowedIds`): no part of the app calls this function, so it could be removed.
- `src/repositories/UserRepository.js` line 42 (`setRole`): only the script `server/scripts/make-moderator.js` calls it, not the running server.
- **Branches (83.73%)** are lower than lines (99.60%). Some checks have only one of their two outcomes tested. We did not write a test for every branch.

Coverage only shows that code ran. It does not show that the code does the right thing, so we also rely on the requirement checks in [traceability.md](traceability.md) and on the browser tests.

## Coverage by file (after, 23 tests)

| File | Lines % | Branches % | Functions % | Uncovered lines |
|------|---------|------------|-------------|-----------------|
| `src/app.js` | 94.74 | 88.89 | 40.00 | 44-46 |
| `src/db.js` | 100.00 | 83.33 | 100.00 | - |
| `src/errors.js` | 100.00 | 100.00 | 100.00 | - |
| `src/middleware/auth.js` | 100.00 | 100.00 | 100.00 | - |
| `src/repositories/AudioRepository.js` | 100.00 | 66.67 | 100.00 | - |
| `src/repositories/BookmarkRepository.js` | 100.00 | 100.00 | 100.00 | - |
| `src/repositories/FollowRepository.js` | 97.37 | 100.00 | 90.00 | 15 |
| `src/repositories/LikeRepository.js` | 100.00 | 100.00 | 100.00 | - |
| `src/repositories/NotificationRepository.js` | 100.00 | 100.00 | 100.00 | - |
| `src/repositories/PhotoStore.js` | 100.00 | 83.33 | 100.00 | - |
| `src/repositories/PostRepository.js` | 100.00 | 97.56 | 100.00 | - |
| `src/repositories/ReportRepository.js` | 100.00 | 100.00 | 100.00 | - |
| `src/repositories/SessionRepository.js` | 100.00 | 100.00 | 100.00 | - |
| `src/repositories/TopicRepository.js` | 100.00 | 100.00 | 100.00 | - |
| `src/repositories/UserRepository.js` | 97.73 | 90.91 | 88.89 | 42 |
| `src/routes/auth.js` | 100.00 | 75.00 | 100.00 | - |
| `src/routes/bookmarks.js` | 100.00 | 100.00 | 100.00 | - |
| `src/routes/follows.js` | 100.00 | 100.00 | 100.00 | - |
| `src/routes/notifications.js` | 100.00 | 100.00 | 100.00 | - |
| `src/routes/posts.js` | 100.00 | 75.00 | 100.00 | - |
| `src/routes/reports.js` | 100.00 | 100.00 | 100.00 | - |
| `src/routes/search.js` | 100.00 | 100.00 | 100.00 | - |
| `src/routes/topics.js` | 100.00 | 75.00 | 100.00 | - |
| `src/routes/upload.js` | 100.00 | 100.00 | 100.00 | - |
| `src/routes/users.js` | 100.00 | 85.71 | 100.00 | - |
| `src/services/AuthService.js` | 100.00 | 76.19 | 100.00 | - |
| `src/services/BookmarkService.js` | 100.00 | 80.00 | 100.00 | - |
| `src/services/FollowService.js` | 100.00 | 83.33 | 100.00 | - |
| `src/services/NotificationService.js` | 100.00 | 100.00 | 100.00 | - |
| `src/services/PostService.js` | 100.00 | 78.31 | 100.00 | - |
| `src/services/ReportService.js` | 100.00 | 63.64 | 100.00 | - |
| `src/services/SearchService.js` | 100.00 | 66.67 | 100.00 | - |
| `src/services/TopicService.js` | 100.00 | 75.00 | 100.00 | - |
| `src/services/UserService.js` | 100.00 | 70.83 | 100.00 | - |
