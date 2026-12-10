# Workspace Instructions (thepainkillermd)

- Use ONLY native IDE file-search/read tools (`grep_search`, `find_by_name`, `view_file`)—NEVER run `rg`, `grep`, or `findstr` in terminal commands.
- Never start long-running dev/watch servers (`npm run dev`, `next dev`) or leave background terminal tasks running.
- Never use `\"` inside PowerShell double-quoted strings; always pass `--no-pager` to git commands, `--yes` to CLI prompts, and run `git pull --rebase origin main` before `git push`.
- Never scan `node_modules/`, `.next/`, `dist/`, `out/`, or `public/images/`.
- Keep `npm run build` in the foreground and finish cleanly in one pass.
