---
title: "Code Grail: secure sandboxes for all of your projects in one window"
description: Code Grail is a Mac app that gives each Git project and worktree its own VS Code in its own sandbox.
slug: code-grail
image: /img/code-grail-sketch.jpg
tags: [AI, Git, macOS]
---

Coding agents make it easy to work on many things at the same time. One agent fixes a bug, another one builds a feature, and a pull request waits for a review. The hard part is to keep track of it all: many VS Code windows, many terminals, many browser tabs, and ⌘Tab to find the right one.

Security is the other problem. Each of those agents runs on my Mac, as my user. It can read my personal files, my keys and all my other projects, and one wrong command or one bad package can delete them or send them to someone else.

[Code Grail](https://grails.de/code-grail/) is my answer to both problems. It is a Mac app that puts all projects in one window and runs each of them in its own sandbox. An agent in a sandbox can work on its project, but it cannot read your personal files or your other projects.

{/* truncate */}

<iframe
  src="https://www.youtube-nocookie.com/embed/S--SMe6OHUU"
  title="Run Claude in a sandbox for each project: Code Grail"
  style={{width: '100%', aspectRatio: '16 / 9', border: 0}}
  allow="encrypted-media; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  loading="lazy"
  allowFullScreen
></iframe>

## One window

The sidebar lists your projects and their Git worktrees. Select one, and its editor, terminal, Git history and GitHub page are there.

![The Home page of Code Grail: the projects in the sidebar, and Live Map with the pull requests and commits of a repository](/img/code-grail-home.webp)

![The Git page of a project: the history with the pictures of the authors, the changed files of a commit and the diff of a file](/img/code-grail-git.webp)

A worktree is a second folder of the same repository with a different branch checked out. That fits agents well, because two of them can work on two branches and never touch each other's files. In Code Grail, a new branch, a remote branch or a pull request becomes a worktree in a few clicks.

![The Overview page of a project: the buttons for git and worktrees, the commands, the git history and the sandbox](/img/code-grail-overview.webp)

When Claude Code waits for you or is done, its folder shows a bell in the sidebar. So you can look at something else until an agent needs you.

## One sandbox for each worktree

Each worktree gets its own VS Code, and that VS Code runs in its own sandbox. You select the kind of sandbox for each folder.

![A hand-drawn sketch of Code Grail: two projects and a pull request worktree, each in its own sandbox, without access to Downloads, Photos or other projects](/img/code-grail-sketch.webp)

**Mac Sandbox** is the default for a new project. VS Code and the agent run on your Mac, in the sandbox that is part of macOS. It starts in seconds and uses the tools you already have, like Homebrew and Node.js, but it cannot change them. An agent in there can change its worktree and the `.git` folder of the project. It cannot read your personal files, your other projects or the Keychain.

**Container** is the most secure option. The agent gets its own Linux system, so everything it installs stays in there. By default, a container can reach every host on the internet. If you know which hosts a project needs, you can limit it to those. If the firewall then blocks something you need, you can allow it with one click. You don't need Docker for this. Code Grail uses [`container`](https://github.com/apple/container), Apple's free tool for Linux containers on the Mac.

**macOS VM** is for work that doesn't fit in the other two, for example an Xcode build. It needs much more disk space and memory.

You can also select **Mac**, which runs everything without a sandbox. The app warns you about that.

![The Sandbox card in Overview: Mac Sandbox, Container, macOS VM and Mac compared, with the settings and the use of the container below](/img/code-grail-sandbox.webp)

## What the sandbox does not do

A sandbox limits the damage an agent can do. It does not make it zero:

- **The agent can push.** If you are signed in with the GitHub CLI, the Mac sandboxes and the containers get that token, and it can usually write to all your repositories. Protect your important branches on GitHub.
- **The Mac Sandbox has no firewall.** An agent in it can reach every host, and also the servers on your Mac, like a local database. If that is a problem for a project, use a container with a limited network.
- **Sandboxes share the Claude Code setup.** You sign in once for all Mac sandboxes and containers. The price is that one of them can read that sign-in and change the Claude Code settings of the others.

I think that is a good trade for daily work, but you should know about it.

## Try it

You need a Mac with Apple silicon and macOS 26 or later.

1. [Download Code Grail](https://github.com/cgrail/code-grail/releases/latest/download/CodeGrail.dmg) and drag it to **Applications**.
2. Start it. The app checks what is missing and helps you install it.
3. Select the folder with your projects.

The Mac Sandbox needs the VS Code app. For containers, you also need Apple's `container` tool.

The first start of a Mac Sandbox downloads the VS Code server, and later starts take seconds. The first start of a container takes some minutes, because the app builds the image.

The app is young: the first commit is from December 18. The [documentation](https://grails.de/code-grail/) describes all features, and the source is on [GitHub](https://github.com/cgrail/code-grail). If something breaks or is missing, [open an issue](https://github.com/cgrail/code-grail/issues).
