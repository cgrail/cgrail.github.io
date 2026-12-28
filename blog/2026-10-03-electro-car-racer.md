---
title: "Electro Car Racer: 90s racing with electric cars"
description: A browser racing game in the style of the 80s and 90s, with split screen, online races and a chiptune soundtrack.
slug: electro-car-racer
icon: 🏎️
date: 2026-10-03T21:56:06Z
tags: [Games, JavaScript]
---

Electro Car Racer is my tribute to the racing games of the 80s and 90s: a road that rolls over the horizon, pixel art and chiptune music. Only the cars are from today. They are all electric. You can play it at [racer.grails.de](https://racer.grails.de/).

{/* truncate */}

## Watch your battery

Your battery drains with the power you draw, and braking gives a little back. To recharge, you drive through energy cells on the road. The further back you are, the more of them there are. The leader gets almost none, so staying in front is hard work.

You can also pick up a boost, or a flash that slows down the car ahead of you.

## Ways to play

- **Championship:** six races against 19 rivals, starting from the back of the grid.
- **Time Challenge:** five stages against the clock.
- **Split screen:** two players on one keyboard or with two gamepads.
- **Online:** up to 20 cars on one grid. If you join during a race, you take over the last rival on the road.
- **Course Builder:** design your own course with sliders. Every course has a code, and any word you type as a code becomes a course too. Try your name.

There are eight cars and twelve sceneries, from forest and snow to roadworks and storm. On a phone, the game has touch controls and the car accelerates by itself.

## No image files, no sound files

Every graphic, every sound and all the music is generated in code. The game is plain JavaScript on an HTML canvas and has no runtime dependencies in the browser.

The source is on [GitHub](https://github.com/cgrail/e-racer).
