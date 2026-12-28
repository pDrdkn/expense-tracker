# Contributing

This guide describes how to run the app and how changes are made in this repository. See [docs/mvp.md](docs/mvp.md) for what the first version should do.

## Install and run the app

You need [Git](https://git-scm.com) and [Node.js](https://nodejs.org) 24. To run the app on a phone, you also need [Expo Go](https://expo.dev/go).

```bash
git clone https://github.com/pDrdkn/expense-tracker.git
cd expense-tracker
npm install
npx expo start
```

Connect the phone to the same Wi-Fi as the computer and scan the QR code, using the camera on iPhone or Expo Go on Android. Press `w` in the terminal to open the app in a browser instead.

## Secrets

A secret is a value that gives access to something, such as a password or an API key. This repository is public, so secrets must never be committed.

- Keep local secrets in `.env.local`. Git ignores all `.env` files except `.env.example`, which lists the names of the variables without real values.
- Never put a secret in the app, including in variables that start with `EXPO_PUBLIC_`. Anyone who has the app can read them.
- If a secret is leaked, revoke it at the service it belongs to and create a new one. Deleting the file is not enough, because the secret is still in the git history.

## Vulnerable packages

Dependabot alerts warn when a package has a known vulnerability. For each alert:

1. Check whether the package is part of the app or only used by the build tools. Vulnerabilities in the app are more urgent.
2. Run `npx expo install --check` to see whether a newer version that fits the Expo SDK is available.
3. If there is no fix yet, leave the alert open and write down why in an issue.

Do not run `npm audit fix --force`. It can replace Expo with an old version that does not work with the rest of the app.

## From issue to merge

All changes go through a pull request. Nobody pushes directly to `main`.

1. **Pick an issue.** Every change starts with an issue that has acceptance criteria. Move it to In progress on the board.
2. **Create a branch** from an updated `main`:

   ```bash
   git switch main
   git pull
   git switch -c feat/purchase-form
   ```

3. **Make the change.** Keep it to what the issue asks for. Create a new issue for anything else you discover.
4. **Commit and push**, following the [commit conventions](#commit-messages).
5. **Open a pull request.** Explain what changed, why, and how to test it. Write `Closes #<issue number>` in the description, so that the issue is closed when the pull request is merged.
6. **Review the changes** in the Files changed tab, and check them against the acceptance criteria.
7. **Squash and merge.** This turns the branch into a single commit on `main`. Make sure that the commit message follows the conventions, then delete the branch.

## Branch names

Use `<type>/<short-description>`, in lowercase with hyphens between words. The types are the same as for commits.

Examples: `feat/purchase-form`, `fix/category-matching`, `docs/contributing-guide`

## Commit messages

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org) and are written in English:

```
<type>(<optional scope>): <summary>

<optional body>

<optional footer>
```

- **Scope** names the part of the app that changes, such as `storage` or `categories`.
- **Summary** uses the imperative mood ("add", not "added"), starts with a lowercase letter, has no period at the end, and is at most about 72 characters.
- **Body** explains why the change was made, when the summary is not enough.
- **Footer** references issues, such as `Closes #12`.

| Type       | Use it for                                        |
| ---------- | ------------------------------------------------- |
| `feat`     | New functionality for the user                    |
| `fix`      | Bug fixes                                         |
| `docs`     | Documentation only                                |
| `style`    | Formatting that does not affect how the code runs |
| `refactor` | Restructuring code without changing its behavior  |
| `test`     | Adding or changing tests                          |
| `chore`    | Maintenance that fits none of the other types     |
| `ci`       | Continuous integration, such as GitHub Actions    |
| `build`    | Build setup and dependencies                      |
| `perf`     | Performance improvements                          |

Example:

```
fix(categories): match keywords case-insensitively

Descriptions typed in uppercase ended up in "Other".

Closes #12
```

Add `!` before the colon for a breaking change, such as `feat(storage)!: change how amounts are stored`.
