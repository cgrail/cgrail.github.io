---
title: "clotainer: secure sandboxes for your coding agents"
description: clotainer is a Mac app that runs coding agents in sandboxes, so they cannot read your personal files or your other projects.
slug: clotainer
icon: /img/projects/clotainer.png
cover: /img/clotainer-sketch.jpg
image: /img/clotainer-sketch.jpg
tags: [AI, Git, macOS]
---

A coding agent runs on my Mac, as my user. It can read my personal files, my keys and all my other projects. One wrong command or one bad package can delete them or send them to someone else.

[clotainer](https://grails.de/clotainer/) is my answer to that. It is a Mac app that runs VS Code, the terminal and the agent of each project in a sandbox. An agent in a sandbox can work on its project, but it cannot read your personal files or your other projects.

It also puts all projects in one window, so you can work with many agents at the same time.

I first looked at other solutions, like Dev Containers. They needed Docker and a setup for each project. clotainer needs no `Dockerfile`, no `docker-compose.yml` and no Docker license. You open a project and work in VS Code and the terminal as usual.

{/* truncate */}

<iframe
  src="https://www.youtube-nocookie.com/embed/tWV0e93uwew"
  title="Containers for Coding Agents made simple: clotainer"
  style={{width: '100%', aspectRatio: '16 / 9', border: 0}}
  allow="encrypted-media; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  loading="lazy"
  allowFullScreen
></iframe>

## One sandbox for each project

Each project gets its own VS Code, and that VS Code runs in its own sandbox. A Git worktree, a second folder of the same repository with a different branch checked out, gets its own sandbox too. You select the kind of sandbox for each folder.

![A hand-drawn sketch of clotainer: two projects and a pull request worktree, each in its own sandbox, without access to Downloads, Photos or other projects](/img/clotainer-sketch.jpg)

**Mac Sandbox** is the default for a new project. VS Code and the agent run on your Mac, in the sandbox that is part of macOS. It starts in seconds and uses the tools you already have, like Homebrew and Node.js, but it cannot change them. An agent in there can change its worktree and the `.git` folder of the project. It cannot read your personal files, your other projects or the Keychain.

**Container** is the most secure option. The agent gets its own Linux system, so everything it installs stays in there. By default, a container can reach every host on the internet. If you know which hosts a project needs, you can limit it to those. If the firewall then blocks something you need, you can allow it with one click. You don't need Docker for this. clotainer uses [`container`](https://github.com/apple/container), Apple's free tool for Linux containers on the Mac.

**macOS VM** is for work that doesn't fit in the other two, for example an Xcode build. It needs much more disk space and memory.

You can also select **Mac**, which runs everything without a sandbox. The app warns you about that.

![The Sandbox card in Overview: Mac Sandbox, Container, macOS VM and Mac compared, with the settings and the use of the container below](/img/clotainer-sandbox.png)

In all of them, the project folder is the same folder at the same path as on your Mac. You can open build results directly in Finder, without a copy or SSH.

## What the sandbox does not do

A sandbox limits the damage an agent can do. It does not make it zero:

- **The agent can push.** If you are signed in with the GitHub CLI, the Mac sandboxes and the containers get that token, and it can usually write to all your repositories. To limit a project to its own repository, turn on **GitHub** in the **Sandbox** card. The app then makes a deploy key for each worktree in place of the token, and deletes the key with the worktree. For this, you must be an admin of the repository. With the key, the agent can still push to that one repository, but it cannot open pull requests. In both cases, protect your important branches on GitHub.
- **The Mac Sandbox has no firewall.** An agent in it can reach every host, and also the servers on your Mac, like a local database. If that is a problem for a project, use a container with a limited network.
- **Sandboxes share the Claude Code setup.** You sign in once for all Mac sandboxes and containers. The price is that one of them can read that sign-in and change the Claude Code settings of the others.

I think that is a good trade for daily work, but you should know about it.

## All projects in one window

With many agents, it is hard to keep track of all the VS Code windows, terminals and browser tabs. In clotainer, they are in one window. The sidebar lists your projects and their Git worktrees. Select one, and its editor, terminal, Git history and GitHub page are there.

![The Home page of clotainer: the projects in the sidebar, and Live Map with the pull requests and commits of a repository](/img/clotainer-home.png)

![The Git page of a project: the history with the pictures of the authors, the changed files of a commit and the diff of a file](/img/clotainer-git.png)

Worktrees fit agents well, because two of them can work on two branches and never touch each other's files. In clotainer, a new branch, a remote branch or a pull request becomes a worktree in a few clicks.

The app fetches all projects when it starts, when it becomes active and every 5 minutes. The sidebar shows how many commits each branch is behind or ahead. On the Home page, Live Map shows the commits and pull requests of the last day on GitHub as a git graph.

![The Overview page of a project: the buttons for git and worktrees, the commands, the git history and the sandbox](/img/clotainer-overview.png)

When Claude Code waits for you or is done, its folder shows a bell in the sidebar. So you can look at something else until an agent needs you.

## Try it

You need a Mac with Apple silicon and macOS 26 or later.

1. [Download clotainer](https://github.com/cgrail/clotainer/releases/latest/download/clotainer.dmg) and drag it to **Applications**.
2. Start it. The app checks what is missing and helps you install it.
3. Select the folder with your projects.

The Mac Sandbox needs the VS Code app. For containers, you also need Apple's `container` tool.

The [documentation](https://grails.de/clotainer/) describes all features, and the source is on [GitHub](https://github.com/cgrail/clotainer). If something breaks or is missing, [open an issue](https://github.com/cgrail/clotainer/issues).
