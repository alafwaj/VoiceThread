# How to contribute

Git steps for the team. Go through them in order the first time. After that you only need sections 3 to 6.

You need Git (https://git-scm.com) and Node.js 22.12 or newer (the LTS version from https://nodejs.org is fine). Run the commands in a terminal: Git Bash or PowerShell on Windows, Terminal on a Mac.

## 1. Clone the repository (once)

Accept the GitHub invitation first, then:

```bash
git clone https://github.com/alafwaj/VoiceThread.git
cd VoiceThread
```

The first time, a browser window opens and asks you to sign in to GitHub.

## 2. Set your identity (once)

Your commits have to carry your own name and the email of your own GitHub account. That is how the instructor sees who did what.

```bash
git config --global user.name "Your Full Name"
git config --global user.email "the-email-on-your-github-account"
```

Check it:

```bash
git config --global user.name
git config --global user.email
```

## 3. Start a piece of work

Always start from the latest `main`, on a new branch of your own.

```bash
git checkout main
git pull
git checkout -b docs/user-stories
```

Name the branch after the work, as `type/short-name`:

| Your work | Example branch name |
|---|---|
| Package 1 | `docs/user-stories` |
| Package 2 | `docs/requirements` |
| Package 3 | `docs/design` |
| Package 4 | `design/wireframes` |
| Package 5 | `docs/backlog` |
| Meeting records | `docs/standup-oct-11` |

## 4. Save your work in small commits

Commit whenever you finish a small part, for example one section of your document. Several small commits over several days are better than one big commit at the end.

```bash
git status
git add docs/requirements.md
git commit -m "docs: add user stories for recording and playback"
```

`git status` shows what you changed, `git add` picks the files to save, and `git commit` saves them with a message.

Commit messages start with a type and say what the commit does:

| Type | Use it for | Example |
|---|---|---|
| `docs:` | Documents | `docs: add non-functional requirements` |
| `design:` | Wireframes and diagrams | `design: add thread view wireframe` |
| `chore:` | Setup and housekeeping | `chore: add wireframes folder` |
| `fix:` | Correcting a mistake | `fix: correct reply duration in requirements` |
| `feat:` | New application features (from Sprint 2) | `feat: add login form` |

Don't write messages like `update`, `stuff`, `changes`, or `final2`.

## 5. Upload your branch

```bash
git push -u origin docs/user-stories
```

After the first push of a branch, plain `git push` is enough.

## 6. Open a pull request

1. Open https://github.com/alafwaj/VoiceThread in your browser.
2. Click the yellow Compare & pull request button that shows up after you push.
3. Give it a clear title, for example "Add user stories".
4. In the description, write `Closes #` followed by your card's number (for example `Closes #1`), so the card closes when the pull request is merged.
5. On the right, under Reviewers, add alafwaj (Amin) and one teammate.
6. Click Create pull request.
7. On the board, drag your card to In review.

## 7. Respond to the review

If changes are requested, make them on the same branch, then commit and push again. The pull request updates by itself.

```bash
git add docs/requirements.md
git commit -m "docs: clarify acceptance criteria for replies"
git push
```

## 8. Review a teammate's pull request

Everyone reviews at least one pull request per sprint.

1. Open the Pull requests tab and pick one that is not yours.
2. Click Files changed and read it.
3. Leave at least one real comment: something unclear, something missing, or something that disagrees with another document. Click the + beside a line to comment on it.
4. Click Review changes, choose Comment, Approve, or Request changes, and submit.

## 9. Common problems

| Problem | What to do |
|---|---|
| `git push` is rejected | Someone else changed `main`. Run `git pull origin main`, then `git push` again |
| "Merge conflict" in a file | Open the file, find the lines marked `<<<<<<<` and `>>>>>>>`, keep the right text, delete the markers, then `git add` the file and `git commit` |
| You committed on `main` by mistake | Do not push. Ask the team leader before doing anything else |
| You are not sure what state you are in | Run `git status` and read what it says |

## 10. Code comments

Every file in `server/src` and `client/src` follows these rules. Reviewers check them in every pull request that changes code.

### File headers

Start every file with a comment that says what the file is for and which requirements it covers, using the numbers in `docs/requirements.md`. A page also names the screen it follows.

```js
// Accounts and sessions (FR-01 to FR-03, FR-31, NFR-04).
```

```jsx
// Home feed (FR-21): original posts, followed users first, newest first.
```

Some kinds of file always say the same thing:

| File | Its first comment says | Example |
|---|---|---|
| Route (`server/src/routes`) | The path, and whether it is behind the login check | `// /api/posts: behind the auth check.` |
| Service (`server/src/services`) | The feature and its FR numbers | `// Following (FR-20).` |
| Repository (`server/src/repositories`) | The one table or folder it is the only code for | `// The only code that reads or writes the posts table.` |
| Page (`client/src/pages`) | The page, its FR numbers and the wireframe or Figma screen | `// Profiles (FR-04, FR-05, FR-11, FR-20), as in wireframe 05.` |

### Functions and blocks

Comment a function or block when its reason is not clear from the code. Say why it is there and give the FR or NFR it comes from. A function whose name already says what it does needs no comment.

```js
// The file is written first and removed again if the database step fails,
// so a failed upload leaves no orphaned audio file (NFR-06).
```

### Security and privacy

Explain every security or privacy decision where it is made, for example why the user id comes from the session, or why a field is never sent to the browser. The ethics section of the final report points to these comments.

### Tests

Name tests after the requirements they check, so the traceability table can list them:

```js
test('FR-11 and FR-18: only the author deletes; the marker keeps the tree', async () => {
```

### Style

Write comments in plain English with `//` line comments. We do not use JSDoc blocks: the class diagram in `docs/uml/class.md` already lists every method.

### What not to leave


- comments that repeat the code, such as `// add one to the count`
- old code that is commented out (Git keeps the history)
- a `TODO` without a backlog number, for example `// TODO: read the length from the file (B-05)`

### Keeping comments true

When you change what code does, change its comment in the same commit. A comment that disagrees with the code is a review comment, like any other bug.

## Rules

- Never commit directly to `main`.
- Never commit passwords, keys, or `.env` files.
- Commit only your own work, from your own account.
