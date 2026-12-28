---
title: "MECH VS. MECH: a 3D mech arena in the browser"
description: Pilot a mech, build turrets and destroy the enemy base, alone or with friends in teams of up to five.
slug: mech-vs-mech
icon: /img/projects/mech-vs-mech.png
cover: /img/mech-vs-mech.jpg
date: 2026-07-14T12:25:13Z
tags: [Games, three.js]
---

MECH VS. MECH is a 3D arena game that runs in the browser. You pilot a mech, hold off waves of enemies and try to destroy their base before they destroy yours. Open [mech.grails.de](https://mech.grails.de), pick a difficulty and hit **DEPLOY**.

{/* truncate */}

<figure>
  <video src="/video/tank-game.mp4" autoPlay loop muted playsInline></video>
  <figcaption>The game in action.</figcaption>
</figure>

## Push, don't wait

The enemy waves get larger and more aggressive over time, so you can't win by standing still. You have machine guns, slow but heavy rockets, and salvage. You earn salvage in the fight and spend it on turrets that defend your base while you push for theirs.

By default it is night. Your mech's lamp is most of the light there is, and you only see enemies that your sensors pick up. If you prefer to see the whole map, switch to day mode.

Some maps have a chasm. The bridges are the only way across, and yes, you can fall off.

## Play with friends

Multiplayer goes from 1v1 to 5v5. There are no enemy waves here, only the other team. Create a room, pick base assault or capture the flag, and wait for the others to join. When a match ends, the next map starts by itself after ten seconds.

## Build your own map

The map editor is a tile painter. You paint ground, walls, ramps and chasms, place both bases, and hit **PLAY** to try the map at once. Your own maps are for single player only, because multiplayer uses the maps on the server.

## Under the hood

The game uses [three.js](https://threejs.org/), and a small Node server runs the lobby and the matches. If you want to host it yourself, the repository has a script that sets up an Ubuntu server.

The source is on [GitHub](https://github.com/cgrail/mech-vs-mech).
