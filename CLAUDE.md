# codeorc-sandbox

Throwaway repo for testing the CodeOrc dispatcher. Not a real product.

## CodeOrc conventions
- Labels: `ready` (may be picked up), `in-progress` (claimed by a session), `needs-input` (waiting on Josh), `risk:low|med|high`.
- One issue per branch and PR. Reference the issue with `Closes #N`.
- Run `npm test` before opening a PR. CI must pass before merge.
- After merging, remove the `ready` and `in-progress` labels from the issue (it should close via `Closes #N`).
- Branch names: `claude/issue-N-short-slug`. Push only the PR's branch; don't leave extra branches behind.
- Every issue or PR comment you (an agent) write must end with the line `<!-- codeorc:agent -->`. Comments appear under Josh's GitHub account, so this marker is the only way to tell agent comments from Josh's. A comment without it is from Josh.
- When resuming an issue that had `needs-input`, read all its comments first and follow Josh's latest answer.
- Risk policy:
  - `risk:low`: use your judgment, merge (squash) when CI passes.
  - `risk:med`: merge when CI passes; list decisions made in the PR body.
  - `risk:high`: before writing code, post a short plan with its decisions as an issue comment, add `needs-input`, and stop. Proceed only after Josh replies approving it.
- If the issue is ambiguous at any risk level and you cannot proceed safely, comment with the specific question, add `needs-input`, remove `in-progress`, and stop.
