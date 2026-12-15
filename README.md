# Telepathic Love Robots 🤖💗

Five robots dance six beat-synced routines to **"TELEPATHY LOVE" by BNYX® & Clara La San**. The page previews the choreography in your browser. Every move can be exported as servo-angle keyframes, so the same routines can later run on real robots.

**▶ Live demo: [telepathy-love-robots.vercel.app](https://telepathy-love-robots.vercel.app)**

---

## Features

- **6 choreographed dances**, each with its own style, formations and difficulty.
- **Locked to the song.** The track was analysed offline: 130 BPM, 96 bars, with a section map. Every move lands on a beat.
- **5-robot stage** drawn on a `<canvas>` in real time:
  - 2D joint kinematics (shoulders, elbows, hips, knees, torso lean, head tilt, hops, turns and stage travel);
  - formations, canons and mirroring;
  - an LED wall and spotlights that pulse with the energy of each bar.
- **The song plays from the top** every time you pick a dance.
- **Timeline** showing intro, verses, choruses, breakdown and outro. Click anywhere on it to seek.
- **Bring your own track.**
  - Load any audio file and the page detects its tempo and sections in the browser.
  - You can also use the built-in synthesized 130 BPM guide beat, tap the tempo, or nudge the beat offset.
- **Choreography sheet** for each dance: a bar-by-bar table of formations, moves and counts.
- **Servo script export:** a JSON keyframe file per robot, ready to feed a servo controller.

## The six dances

| # | Dance | Style | Level |
|---|-------|-------|-------|
| 1 | Signal Lock | Popping & tutting | Medium |
| 2 | Telepathy Wave | Fluid canon ripples | Medium |
| 3 | Heartbeat Half-Time | Slow sway at a 65 BPM feel | Easy |
| 4 | **Circuit Bounce** *(default)* | High-energy club | Hard |
| 5 | Mirror Mind | Call & response | Medium |
| 6 | Runway Heartbreak | Vogue femme & ballroom drama, rainbow lights & floating hearts | Hard |

## Song analysis

Measured offline with `librosa`:

| | |
|---|---|
| Tempo | 130.00 BPM (4/4) |
| First downbeat | 0.015 s |
| Length | 96 bars · 2:57 |

**Structure (bars):**
intro 8 → verse 16 → chorus 16 → verse 8 → chorus 8 → break 8 → verse 8 → chorus 16 → outro 8

The routines treat each section type differently:
- verses build the groove;
- choruses use the big formation hits;
- in the break, the centre robot dances a solo;
- the outro ends on a final pose.

## Controls

| Key / control | Action |
|---|---|
| `Space` | Play / pause |
| `1` – `6` | Select a dance (it restarts with the song) |
| `←` / `→` | Seek back / forward one bar |
| Timeline click | Seek to that point |
| Load audio file | Use your own track (tempo and sections are auto-detected) |
| Guide beat | Use the synthesized 130 BPM click instead of the song |
| BPM · Tap · Offset · Mark bar 1 | Fine-tune the beat grid by hand |

## Servo script export (for real robots)

Pick a robot (R1–R5) in the side panel. You can copy its whole routine as JSON, sampled on a **1/8-note grid** (about 230 ms at 130 BPM).

Each frame has 15 columns:

```
t_ms, head_roll, torso_lean,
R_shoulder, R_elbow, L_shoulder, L_elbow,
R_hip, R_knee, L_hip, L_knee,
turn_deg, hop_cm, stage_x_m, stage_z_m
```

Conventions:
- **R/L** are the *robot's own* right and left. On the front-view stage, the robot's right arm is on the screen's left.
- **Angles** are in degrees from the neutral standing pose.
- **turn_deg** is the body rotation about the vertical axis.
- **hop_cm** is the vertical lift.
- **stage_x_m / stage_z_m** give the position on stage in metres. x runs left/right and z runs downstage/upstage.

Map each column to a servo channel, apply your robot's offsets and limits, and play the frames back on the same timestamps as the audio.

## Run locally

It's a static site with no build step:

```bash
git clone https://github.com/BernieTv/Telepathic-Love-Robors.git
cd Telepathic-Love-Robors
python3 -m http.server 8000
# open http://localhost:8000
```

Serve it over HTTP rather than opening the file directly, because the browser needs `fetch` to load the MP3.

## Analytics

Self-hosted Umami (the `mpatia-analytics` Vercel project), reached at https://lisan-al-gaib-analytics.vercel.app.
`analytics.js` loads the tracker and session recorder on the production domain only, and reports which dance is picked, own audio files loaded and servo scripts copied.
To test it on another address, add `?lg_analytics=1` to the URL.

## Deploy

Any static host works. For Vercel:

```bash
npx vercel --prod
```

No framework, build command or output directory is needed.

## Project structure

```
index.html            # the whole app: stage renderer, choreography engine, audio sync, UI
telepathy-love.mp3    # the song
favicon.svg           # robot-head icon
favicon-32.png        # PNG fallback icon
apple-touch-icon.png  # iOS home-screen icon
```

## How it works (short version)

1. **Move library.** Each move is a set of keyframes on beats with an easing. `snap` gives robotic hits and `smooth` gives fluid motion.
2. **Dance spec.** Each dance maps each section type to:
   - a formation;
   - a canon delay and order (left→right, right→left, centre-out…);
   - a mirror mode;
   - a move sequence measured in bars;
   - optionally, a solo for the centre robot.
3. **Planner.** The planner expands the spec across the song's section map into a timed plan for every robot.
4. **Renderer.** Every animation frame, the renderer evaluates each robot's pose at the current audio time from the Web Audio clock, then draws the stage.

## Music

"TELEPATHY LOVE" is by BNYX® & Clara La San. The audio file is included with the permission of the repository owner. All rights to the recording belong to its respective rights holders.
