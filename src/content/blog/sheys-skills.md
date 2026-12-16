---
title: "/shey: one command to build apps with AI agents"
description: "Why I packed my whole app-building workflow into a single agent skill, and what's inside it: flows, helpers, a design rulebook and two small Rust tools."
pubDate: 2026-12-16
tags: ["ai", "agents", "skills", "workflow"]
draft: true
---

I don't write most of my code by hand anymore. Agents do. My job is to decide what gets built, how it should feel, and whether it's actually done.

That works, but only if the agent follows the same process every time. So I wrote it down as a skill. It's called `/shey`, and it lives in a repo called **sheys-skills**.

## One command

Everything starts with `/shey` and a sentence:

```text
/shey new app: a habit tracker for students
/shey the login button does nothing
/shey make the home screen feel more premium
/shey add the Supabase MCP
```

The skill works out what kind of request it is and picks one flow: new project, feature, bug, UI change, question, add-on, ship, or learn. It reads only that one file and follows its steps in order. Nothing else gets loaded.

It's written in the open Agent Skills format, a folder with a `SKILL.md`, so the same skill works in Claude Code, OpenCode and Antigravity.

## The boss and the helpers

The main agent is the **boss**. It plans, hands work out, and checks what comes back. It doesn't edit code itself.

The real work goes to helpers, each with a short brief: scout, researcher, designer, builder, checker, reviewer, code reviewer. Work is split into parts that touch separate files, so helpers run in parallel by default.

This keeps the boss's context small, which is the whole point. **Token cost matters a lot to me.** I tried heavier setups and dropped them because they burned through tokens. `/shey` reads an index first, then only the file it needs, and waits on blocking calls instead of polling.

Each helper also gets the thinking level its job needs, not the max.

## Ask early, then run

Before building anything, `/shey` "grills" me. It lists the open decisions as a tree and asks everything it can in one round, with a recommended answer for each, so I can mostly just say yes.

Facts aren't my job. If a question needs to know what the code does or what a library supports, a scout goes and finds out while I answer the rest.

Once I approve a short plan, about five lines, it builds and verifies without stopping. The only things that always pause are irreversible ones: deploys, deleting data, production migrations, force pushes.

## UI first

UI and UX are what I care about most, so a big part of the skill is a design rulebook, split into small files: tokens, palette, motion, states, mobile, web, brand, and more.

My favourite one is the **anti-slop** list. It's every tell that makes a UI look AI-generated, each with a fix:

- Purple-to-blue gradient hero → a neutral surface and one accent
- Emoji as icons → one real icon family, one weight
- Sparkle icons for "AI" → say what the feature actually does
- Bento grid by default → only for dense feature lists or dashboards
- Fake terminal window as decoration → a real product screenshot

The baseline rule: never let the AI pick colours, icons or layout without being told.

## Proof, not claims

"It works" from an agent means nothing on its own. So before any PR, the agent has to record proof that the user path works:

```bash
shey proof add "Signup works" -- npm run test:e2e -- signup
shey proof check   # fails if a proof is stale or failed
```

For a bug, it records the failure on the old commit and the pass on the new one. No proof, no PR.

On top of that there's exactly one code review per branch, plus one design review for UI work. No panels of reviewers arguing with each other.

## It learns from my corrections

When I reject something, `/shey` runs the **learn** flow. The lesson becomes one short line in the project's `docs/avoid.md`:

```md
- No card grids on the home screen. Use a plain list.
```

If it can be checked, it gets a tag like `forbid: <regex> in <glob>`, and `shey check --avoid` enforces it from then on. If the same lesson comes back twice, it needs a real check. And if it applies to every project, it gets proposed as an edit to the skill itself.

## Two small tools

The skill comes with two Rust CLIs, built as release binaries so installing doesn't need a Rust toolchain:

- **`shey`**: `shey env` tells the agent which app it's running in and which models it can use. `shey mcp sync` writes one MCP server list for every agent. `shey check` runs quality and anti-slop checks. `shey palette` builds dark and light colours from one accent, with contrast checks.
- **`pinpoint`**: live review. It opens my running app with a comment layer. I press **C**, click on anything and leave a note. The agent picks it up and fixes it while I keep commenting.

```bash
pinpoint start --url http://localhost:5173
pinpoint wait      # the agent waits for my comments, costs nothing
```

## What I got out of it

The biggest change isn't speed. It's that every project now runs the same way: questions first, a short plan, parallel helpers, proof before a PR, and lessons that stick. I spend my time on the parts I actually care about, which is how the thing looks and feels.

The repo is private for now while I keep changing it. If you're building something similar, I'd like to compare notes. [Get in touch](/#contact).
