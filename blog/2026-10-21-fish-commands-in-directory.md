---
title: The commands you use most, in every directory
description: A fish shell extension that shows your most used commands of the current directory and puts them on the prompt with Ctrl and a number.
slug: fish-commands-in-directory
icon: 🐟
date: 2026-10-21T11:26:03Z
tags: [fish, Terminal]
---

Every project has its own few commands. In one it is `npm run build`, in the next one `docker compose up`. I wrote a small [fish](https://fishshell.com) extension that shows them when you enter the directory.

{/* truncate */}

```
~/code/myapp
recent commands: 1. npm run build (42x)   2. npm test (31x)   3. docker compose up (12x)
>
```

Press `Ctrl`+`1` to put `npm run build` on the prompt, then `Enter` to run it. Nothing runs by itself.

![A fish prompt with the line "recent commands: 1. npm install (1x)" above it](/img/fish-commands.png)

## How it works

[atuin](https://atuin.sh) already saves every command together with the directory it ran in. The extension only asks its database for the commands of the current directory and adds the key bindings. It needs no background process and no second history file.

It suggests only commands of common tools like `npm`, `git` or `docker`, so `ls` and `cd` stay out. You can change that list and the number of suggestions.

## Install

You need fish 4 or later and `sqlite3`, which comes with macOS. The script installs atuin if it is missing:

```sh
git clone https://github.com/cgrail/fish-shell-commands-in-directory
cd fish-shell-commands-in-directory
./install.fish
```

Then open a new shell. To start with the history that you already have, run `atuin import auto`.

`Ctrl` with a number does not work in every terminal. It works in kitty, Ghostty, WezTerm, foot and recent versions of Alacritty. It may not work in others, for example in the terminal of VS Code.

The source is on [GitHub](https://github.com/cgrail/fish-shell-commands-in-directory).
