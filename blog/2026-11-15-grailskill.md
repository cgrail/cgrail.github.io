---
title: "grailskill: teach Claude how I develop"
description: A small Claude Code plugin with my rules for code, tests, wording and commits, so that I don't repeat them in every project.
slug: grailskill
icon: 🧠
date: 2026-11-15T17:37:14Z
tags: [AI, Claude Code]
---

I want the same things in every project: small files, tested logic, simple words. A coding agent doesn't know that, so the same rules end up in the `CLAUDE.md` of each project. [grailskill](https://github.com/cgrail/grailskill) puts them in one place, as a plugin for Claude Code.

{/* truncate */}

## Two skills

**`develop-like-christian-grail`** has the rules. Some of them:

- Files stay under 300 lines.
- Logic has at least 90% test coverage, and the views only call it.
- Words are simple, and sentences are short.
- Claude runs the automatic checks. I test on the device and in the browser, and I judge how it looks and feels.
- A change that a user would notice gets a line in the changelog, in the same commit.

**`todo`** works through a `todo.md` file, with one subagent and one commit for each item.

A project can still have its own `CLAUDE.md`, and that one wins. It only needs to say what is special about the project.

## Install

```
/plugin marketplace add cgrail/grailskill
/plugin install grailskill@grailskill
```

These are my rules, and yours are probably different. But the idea is easy to copy: if you tell your agent the same thing for the third time, write it down in a skill.
