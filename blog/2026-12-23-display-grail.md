---
title: "Display Grail: switch your displays with one click"
description: A Mac menu bar app that switches between the MacBook display and external displays, and remembers the mode for each display.
slug: display-grail
icon: /img/projects/display-grail.png
cover: /img/display-grail.png
date: 2026-12-23T17:16:02Z
tags: [macOS]
---

At the desk, I want only the big display. In a meeting room, I want to mirror my MacBook. macOS can do both, but not with one click. [Display Grail](https://github.com/cgrail/display-grail) is a small menu bar app for that.

{/* truncate */}

![The Display Grail menu with the modes Both Displays, External Display Only and Mirror MacBook to External Display](/img/display-grail.png)

It has three modes:

- **Both Displays**
- **External Display Only**
- **Mirror MacBook to External Display**, to share your screen

The app remembers the mode for each display. When you connect the display again, it sets the same mode. If you unplug the external display, the MacBook display turns on again, so you don't sit in front of a black screen.

In the settings, you see all displays that the app knows and can change their modes. You can also let the app start when you log in.

There is no download yet. The source is on [GitHub](https://github.com/cgrail/display-grail).
