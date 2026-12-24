---
title: "Code Grail: a container for every coding agent"
description: Code Grail is a Mac app that gives each Git project and worktree its own VS Code in its own Linux container.
slug: code-grail
tags: [AI, Git, macOS]
---

Coding agents make it easy to work on many things at the same time. One agent fixes a bug, another one builds a feature, and a pull request waits for a review. The hard part is to keep track of it all: many VS Code windows, many terminals, many browser tabs, and ⌘Tab to find the right one.

And each of those agents runs on my Mac, as my user, next to all my other files.

[Code Grail](https://grails.de/code-grail/) is my answer to both problems. It is a Mac app that puts all projects in one window and gives each of them its own sandbox.

{/* truncate */}

## One window

The sidebar lists your projects and their Git worktrees. Select one, and its editor, terminal, Git history and GitHub page are there.

A worktree is a second folder of the same repository with a different branch checked out. That fits agents well, because two of them can work on two branches and never touch each other's files. In Code Grail, a new branch, a remote branch or a pull request becomes a worktree in a few clicks.

When Claude Code waits for you or is done, its folder shows a bell in the sidebar. So you can look at something else until an agent needs you.

## One container for each worktree

Each worktree gets its own VS Code, and that VS Code runs in its own Linux container. An agent in there sees its worktree and the `.git` folder of the project. It does not see your other projects or the rest of your Mac.

By default, a container can reach every host on the internet. If you know which hosts a project needs, you can limit it to those. If the firewall then blocks something you need, you can allow it with one click.

You don't need Docker for this. Code Grail uses [`container`](https://github.com/apple/container), Apple's free tool for Linux containers on the Mac.

Some work doesn't fit in a Linux container, for example an Xcode build. For that, a folder can run in a macOS VM or directly on the Mac. On the Mac there is no sandbox, and the app warns you about that.

## What the sandbox does not do

A container limits the damage an agent can do. It does not make it zero:

- **The agent can push.** If you are signed in with the GitHub CLI, the containers get that token, and it can usually write to all your repositories. Protect your important branches, or save a token with fewer rights in the app.
- **Containers share the Claude Code setup.** You sign in once for all of them. The price is that one container can change the Claude Code settings of the others.

I think that is a good trade for daily work, but you should know about it.

## Try it

You need a Mac with Apple silicon and macOS 26 or later.

1. [Download Code Grail](https://github.com/cgrail/code-grail/releases/latest/download/CodeGrail.dmg) and drag it to **Applications**.
2. Start it. The app checks what is missing, like Apple's `container` tool, and helps you install it.
3. Select the folder with your projects.

The first start of a container takes some minutes, because the app builds the image.

The app is young: the first commit is from December 18, and today it is at version 0.3.0. The [documentation](https://grails.de/code-grail/) describes all features, and the source is on [GitHub](https://github.com/cgrail/code-grail). If something breaks or is missing, [open an issue](https://github.com/cgrail/code-grail/issues).
