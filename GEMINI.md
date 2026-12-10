# Workspace Instructions (thepainkillermd)

- Always use native IDE search/read tools instead of running `rg`, `grep`, or `findstr` in PowerShell.
- Never use `\"` inside PowerShell double-quoted strings; pass `--no-pager` to git commands and never leave watch servers running in background tasks.
- Never scan `node_modules/`, `.next/`, `dist/`, or `public/images/`.
- Because GitHub Actions auto-commits synced reviews to main, always run `git pull --rebase origin main` before pushing new local commits.
