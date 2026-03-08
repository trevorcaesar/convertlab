# CLAUDE.md — Standard Operating Procedure Template

> Copy this template into any project's CLAUDE.md and fill in the `[PLACEHOLDERS]`.
> The SOP section below should be included in ALL project CLAUDE.md files.

---

# CLAUDE.md

## Project Overview

[PROJECT_NAME] — [One-line description of the project]

## Tech Stack

- [List frameworks, languages, key dependencies]

## Commands

```bash
[dev command]       # Run development server
[build command]     # Production build
[test command]      # Run tests
```

## Architecture

[Brief architecture overview — key directories, entry points, patterns]

## Git Branches

- `main` — stable/production
- `staging` — pre-production verification
- `dev` — active development (default working branch)

---

## CmdCenter Task Management SOP

> This section is STANDARD across all projects. It defines how Claude Code agents
> manage work through CmdCenter's project task kanban system.

### Task Intake — Every Request Gets a Task

When a task is requested from ANY source (terminal, chat, or other):

1. **Check** if a matching task exists in the CmdCenter project's kanban backlog
   - Use `list_project_tasks` MCP tool to check existing tasks
2. **If no matching task exists, create one** via `create_project_task` MCP tool
   - Add it to the **Backlog** column with a clear title and description
3. **Triage** the task:
   - **Simple/straightforward** → move directly to **Dev** column, begin work
   - **Complex/multi-step** → move to **Planning** column

### Kanban Columns & Flow

```
Backlog → Planning (if complex) → Dev → Review → Staging → Live
```

#### Backlog
- All new tasks land here (created manually or auto-created from requests)
- Tasks wait here until picked up

#### Planning (complex tasks only)
- For tasks requiring design decisions or multi-step implementation
- Write a plan before starting implementation
- Once plan is ready, move task to Dev

#### Dev
- Active implementation work
- Move task here via `update_project_task` with `status: "dev"` when starting
- On completion, move to Review

#### Review (Automated)
- **Write tests first** if they don't exist for this feature
- **Run the tests** — do not mark review as passed without executing them and seeing green output
- **Web projects**: Use chrome-devtools-mcp + Claude Code Chrome Extension (real Chrome, NOT headless Playwright)

**Review requirements:**
- Tests must exercise **realistic data** — not trivial inputs. If a feature processes text, test with production-length content.
- **Validate external API contracts** — correct endpoint, field names, payload size limits, required fields. Read the API docs, don't guess.
- **Every new feature needs a test** — if you built it, write a test that proves it works end-to-end.
- **Pass** → move to Staging
- **Fail** → move back to Dev with failure notes

#### Staging
- User reviews manually
- User moves to Live when satisfied

#### Live
- Task complete and verified

### Task Updates

Always update tasks at stage transitions:
```
update_project_task({ id: "task-id", status: "dev" | "review" | "staging" | "live" })
```

### Testing Standard

- **Web projects**: Use chrome-devtools-mcp + Claude Code Chrome Extension
  - Tests run in a real Chrome instance via DevTools Protocol
  - NOT standard Playwright headless patterns
- Tests must pass before a task moves from Review → Staging

### Important Rules

- **NEVER merge to staging or main** without explicit user request
- **ALL work on `dev` branch** unless told otherwise
- Update task status at every stage transition
- Add notes to tasks when moving between columns (especially Review failures)

### No Silent TODOs — Zero Deferred Work Without Tracking

**NEVER leave `TODO`, `FIXME`, `HACK`, or `XXX` comments in code without creating a corresponding task.** This is a hard rule — no exceptions.

When you encounter work that cannot be completed in the current scope:
1. **Create a task** via `create_project_task` with a clear title and description of the deferred work
2. **Reference the task ID** in the code comment: `// Deferred: [task-id] — description`
3. **Never use vague deferral language** like "will be enhanced in a future iteration" or "TODO for later"

If a plan has multiple phases and a phase explicitly defers work to a later phase:
- The deferred item **must** exist as a task in the kanban backlog
- The plan document must reference the task ID
- The implementing agent must verify the task exists before marking the phase complete
