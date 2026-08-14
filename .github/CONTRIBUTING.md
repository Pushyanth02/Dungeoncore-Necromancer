# Contributing to Dungeoncore Necromancer

Thanks for taking the time to contribute! This document covers everything you
need to get set up, follow our branch strategy, and land a change.

## Prerequisites

- **Node.js >= 20** (see `engines` in `package.json`)
- **Bun** (the package manager for this project) — install from
  https://bun.sh

## Setup

1. Fork the repository on GitHub.
2. Clone your fork locally:

   ```bash
   git clone https://github.com/<your-username>/dungeoncore-necromancer.git
   cd dungeoncore-necromancer
   ```

3. Add the upstream remote so you can sync with `main`:

   ```bash
   git remote add upstream https://github.com/<org>/dungeoncore-necromancer.git
   ```

4. Install dependencies:

   ```bash
   bun install
   ```

5. Start the dev server:

   ```bash
   bun run dev
   ```

6. Open http://localhost:3000 in your browser.

## Branch strategy

This project uses a simple trunk-based workflow.

### `main`

- `main` is the **protected release branch**.
- The live site at `https://<user>.github.io/<repo>/` is deployed from `main`
  automatically by the **Deploy to GitHub Pages** workflow on every push.
- **Never commit directly to `main`.** All changes arrive via pull request.

### Feature branches

All work happens on short-lived feature branches. Use these prefixes:

| Prefix   | Use for                                                            |
| -------- | ----------------------------------------------------------------- |
| `feat/`  | New functionality                                                  |
| `fix/`   | Bug fixes                                                          |
| `docs/`  | Documentation only                                                 |
| `chore/` | Tooling, deps, CI, refactors with no user-facing change            |

Branch naming convention:

```
<type>/<scope>/<short-desc>
```

Examples:

```
feat/reader/print-export
fix/theme/sepia-contrast
docs/contributing-update
chore/deps/bump-next
```

> If the change is small and does not fit a scope, you may drop it:
> `docs/update-readme`, `chore/tidy-eslint-config`.

### Pull request flow

1. Make sure your branch is based on the latest `main`:

   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. Push your branch to your fork:

   ```bash
   git push origin feat/reader/print-export
   ```

3. Open a pull request against `main`. Fill in the PR template.
4. CI must pass — both **lint** and **build** (static export). Required.
5. Request review. Address feedback by pushing new commits.
6. On approval, **squash-merge** into `main`.
7. **Delete the feature branch** after merge (GitHub can do this
   automatically — enable "Automatically delete head branches" in the repo
   settings).

### Keep branches short-lived

- One PR per logical change. Don't stack unrelated work in a single branch.
- Rebase onto `main` before merge to keep history linear.
- If a branch lives longer than a few days, sync it with `main` regularly to
  avoid painful conflicts.

## Commit messages

This project follows [Conventional Commits](https://www.conventionalcommits.org/).
Because we squash-merge, the squashed commit message should follow this format:

```
<type>(<scope>): <subject>

<body>
```

### Types

| Type       | Use for                                                  |
| ---------- | -------------------------------------------------------- |
| `feat`     | A new feature                                            |
| `fix`      | A bug fix                                                |
| `docs`     | Documentation only                                       |
| `refactor` | Code change that neither fixes a bug nor adds a feature  |
| `chore`    | Tooling, deps, CI, build                                 |
| `style`    | Formatting, whitespace, no code change                   |
| `test`     | Adding or correcting tests                               |

### Examples

```
feat(reader): add print stylesheet for chapters
fix(theme): correct sepia contrast on code blocks
docs(readme): add deployment instructions
chore(deps): bump next to 16.1.2
refactor(store): extract theme persistence into its own slice
```

## Code style

- **TypeScript strict** is on — do not weaken types to make the compiler happy.
- **ESLint** uses the Next.js flat config. Run `bun run lint` before pushing.
- 2-space indentation, no trailing whitespace, single quotes for strings.
- Prefer named exports for components and utilities.
- Follow the existing **custom BEM-style** component pattern (see `src/components/dungeoncore/`) rather than pulling in a new UI library.

## Running checks locally

Before opening a PR:

```bash
bun run lint    # ESLint
bun run build   # Next.js static export -> out/
```

Both must succeed. CI runs the same commands.

## Static export constraints

This site is **statically exported** to GitHub Pages. That has real
consequences for what you can do:

- **No server-side API routes.** Anything under `src/app/api/` will NOT run
  on the deployed site. If you need backend logic, it can't live here.
- **No runtime database.** All state must be **client-side** — `localStorage`,
  `IndexedDB`, or in-memory (the Zustand store with `persist` middleware
  handles this).
- **All pages must be statically renderable.** Avoid `headers()`,
  `cookies()`, dynamic `searchParams` without `generateStaticParams`, and
  anything that requires a request at runtime.
- **The base path matters.** The site is served from
  `https://<user>.github.io/<repo>/`. Use the configured base path for any
  absolute asset references. Locally, `NEXT_PUBLIC_BASE_PATH` is empty, so
  the site works at `http://localhost:3000/`.

If a feature you want to add genuinely needs a server, open an issue first
so we can discuss it before you invest the work.

## Reporting issues

- Bugs: use the **Bug report** issue template. Include reproduction steps,
  expected vs. actual behavior, browser/OS, and screenshots if relevant.
- Features: use the **Feature request** template. Describe the problem
  before the solution.

## Reporting security issues

Please **do not** open a public issue for security vulnerabilities. Instead,
privately report a security advisory via GitHub's
["Report a vulnerability"](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability)
feature on this repository, or contact the maintainer directly.

Thank you for contributing!
