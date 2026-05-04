# Ai Hemaya — Camera Video Manifest

This is the canonical list of CCTV video clips referenced by
`2026-04-03_Demo_MVP_Version245.html` (the demo). The HTML expects each
file under the exact filename listed below. When the file is missing the
demo falls back to a generated `<canvas>` placeholder via the inline
`onerror` handler in `populateDashCameras()`.

**Where to put the files:** drop them directly into this `videos/`
directory, using the filenames in the "Expected filename" column
exactly. Spaces, capitalisation, dashes and underscores all matter — the
JavaScript looks them up by string match.

**Path note (will be fixed during refactor):** the HTML currently
references videos as `../videos/...` because the original setup had the
HTML one folder deep. After the refactor splits the monolith into
`index.html` + `js/` + `css/` we will rewrite these paths to plain
`videos/...`. Until then, if you preview the HTML in place, copy or
symlink the `videos/` folder one level up so the relative path resolves.

## Cameras WITH video footage (16 entries)

These map directly to a real `.mp4` file. Source: `videoMap` object in
the HTML (line ~10254).

| Camera ID | Camera Name | Location | Expected filename |
|---|---|---|---|
| CAM-SA-G01 | Hotel Lobby | Ground Floor | `CAM-SA-G01_Main-Lobby_Grand-Marble-Hall-Kandura-Man_PTZ-10s.mp4` |
| CAM-SA-G02 | VIP Entry | Ground Floor | `CAM-SA-G02_Reception_Turnstile-Entrance-Two-Guards_Fixed-5s.mp4` |
| CAM-SA-G03 | Concierge | Ground Floor | `CAM-SA-G03_Mail-Room_Building-Entrance-Palms-Revolving-Door_PTZ-10s.mp4` |
| CAM-SA-G04 | Valet Entrance | Ground Floor | `CAM-SA-402_Lounge-Area_Reception-Desk-Guests-Checking-In_Fixed-5s.mp4` |
| CAM-SA-G05 | Lounge Area | Ground Floor | `CAM-SA-701_Floor7-Lobby_Elevator-Landing-Waiting-Area_Fixed-5s.mp4` |
| CAM-SA-G06 | Lobby Entrance | Ground Floor | `CAM-SA-1301_Floor13-Hallway_VIP-Access-Corridor-Marble_PTZ-10s.mp4` |
| CAM-SA-G07 | Parking Area | Ground Floor | `CAM-SA-R01_Rooftop_Guard-Booth-Parking-Area_PTZ-10s.mp4` |
| CAM-SA-202 | Stairwell | Floor 2 | `CAM-SA-202_Stairwell_Floor2-Metal-Railings-Exit-Sign_Fixed-5s.mp4` |
| CAM-SA-302 | Gentleman's Spa Area | Floor 3 | `CAM-SA-1701_Pool-Deck_Loungers-Ocean-View-High-Rise_PTZ-10s.mp4` |
| CAM-SA-1001 | Elevator Area | Floor 10 | `CAM-SA-1001_Penthouse-Lobby_Elevator-Hall-Kandura-Man_PTZ-10s.mp4` |
| CAM-SA-1101 | VIP Suite Entrance | Floor 11 | `CAM-SA-1101_VIP-Suite-Entrance_Marble-Lobby-Elevators-Group_PTZ-10s.mp4` |
| CAM-SA-1701 | Stairwell Floor 17 | Floor 17 | `CAM-SA-101_Corridor-A_Stairwell-Floor17-Exit-Sign_Fixed-5s.mp4` |
| CAM-SA-1702 | Server Room Access | Floor 17 | `CAM-SA-302_Security-Checkpoint_Guard-Glass-Partition-Card-Reader_Fixed-5s.mp4` |
| CAM-SA-1703 | Server Room A | Floor 17 | `CAM-SA-502_Server-Room_Racks-Technician-Blue-LEDs_Fixed-5s.mp4` |
| CAM-SA-1704 | Server Room B | Floor 17 | `CAM-SA-601_Floor6-Corridor_Office-Wing-Emergency-Exit_Fixed-5s.mp4` |
| CAM-SA-R02 | Helipad | Rooftop | `CAM-SA-R02_Helipad_Landing-Pad-City-Ocean-Panorama_PTZ-10s.mp4` |

## Cameras WITHOUT video (canvas placeholder only)

These exist in `cameraData` but are not in `videoMap`, so they always
render the generated canvas placeholder. If you have footage for any of
them, add the file plus a new entry in `videoMap` and the demo will pick
it up automatically.

| Camera ID | Camera Name | Location |
|---|---|---|
| CAM-SA-1502 | Control Room | Floor 15 |

## Mismatched filenames — heads-up

A few entries in the videoMap point at files whose ID prefix does NOT
match the camera ID (these were intentional reuses of existing footage,
preserved exactly as in the original demo):

- `CAM-SA-G04` → `CAM-SA-402_*.mp4` (uses Floor 4 reception clip)
- `CAM-SA-G05` → `CAM-SA-701_*.mp4` (uses Floor 7 lobby clip)
- `CAM-SA-G06` → `CAM-SA-1301_*.mp4` (uses Floor 13 hallway clip)
- `CAM-SA-G07` → `CAM-SA-R01_*.mp4` (uses Rooftop guard booth clip)
- `CAM-SA-302` → `CAM-SA-1701_*.mp4` (uses Floor 17 pool deck clip)
- `CAM-SA-1701` → `CAM-SA-101_*.mp4` (uses Floor 1 corridor clip)
- `CAM-SA-1702` → `CAM-SA-302_*.mp4` (uses Floor 3 security checkpoint clip)
- `CAM-SA-1703` → `CAM-SA-502_*.mp4` (uses Floor 5 server room clip)
- `CAM-SA-1704` → `CAM-SA-601_*.mp4` (uses Floor 6 corridor clip)

When matching your local files, look at the **filename** column above,
not at the camera ID. The filename is the source of truth.

## Git note

`.gitignore` is configured to ignore the actual video binaries
(`videos/*.mp4`, `*.mov`, `*.webm`) so the repo stays small. Only this
`MANIFEST.md` is checked in. Once we agree on a hosting strategy
(Git LFS, S3/CDN, or just committing them) we'll revisit.
