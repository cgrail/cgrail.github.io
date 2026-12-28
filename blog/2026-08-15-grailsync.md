---
title: "GrailSync: see what rsync will do before it does it"
description: A Mac app that compares a folder on your Mac with a folder on a server and shows every change before it syncs.
slug: grailsync
icon: /img/projects/grailsync.png
date: 2026-08-15T16:51:14Z
tags: [macOS, rsync]
---

rsync is a great tool, and one wrong flag or a missing slash can delete the wrong files. [GrailSync](https://github.com/cgrail/grailsync) is a Mac app on top of rsync that shows you what would happen first.

{/* truncate */}

## Dry run first

Press **Dry Run**, and the app asks rsync what it *would* do. Nothing is copied, moved or deleted. If both sides match, it says **Everything is OK**. If not, you see your Mac on the left and the server on the right, with one row for each path and the direction of each change in the middle.

Every folder also sums up what is inside it, so you don't have to open them all:

```
Pictures    +5  −2  1 modified  2,1 MB
```

## Three kinds of job

You choose what you want in plain words, not in flags:

- **Fetch only:** from the server to the Mac. Nothing on the server changes.
- **Push only:** from the Mac to the server. Nothing on the Mac changes.
- **Keep in sync:** both directions. The newer file wins, and nothing is ever deleted.

rsync only works in one direction, so **Keep in sync** runs it twice. If a file changed on both sides, the app marks it as a conflict. The newer copy still wins, so look at those files before you sync.

## Try it

GrailSync needs macOS 14 or later. It works with the rsync that comes with macOS and with the one from Homebrew. You sign in with an SSH key or a password, and passwords are kept in your keychain.

There is no download yet, so you build it yourself with Xcode 26:

```sh
git clone https://github.com/cgrail/grailsync
cd grailsync
./build.sh --install
```
