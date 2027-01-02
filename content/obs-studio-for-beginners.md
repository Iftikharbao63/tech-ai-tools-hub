---
title: "OBS Studio for Beginners: Record or Stream"
slug: "obs-studio-for-beginners"
image: "/images/obs-studio-for-beginners.jpg"
imageAlt: "Original illustration of a computer screen showing a recording scene with screen capture, webcam inset and audio level meters"
description: "Set up OBS Studio for your first recording or stream: download safely, run the wizard, build a scene, check audio, and make a test recording that works."
category: "How-To"
date: "2027-01-01"
updated: "2027-01-01"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 7
excerpt: "OBS Studio looks complicated because it shows every control at once. For a first recording you need only four things: the wizard, one scene, checked audio and a short test."
tags: "OBS Studio, screen recording, live streaming, beginners, how-to"
featured: false
---

OBS Studio is free, open-source software for recording your screen and live streaming, with no watermark and no paid tier. The beginner route is short: download it from the official site, run the Auto-Configuration Wizard, add your screen and microphone to one scene, check the audio meters move, then make a short test recording before the real one.

For a quick clip, your computer may already do enough — see [how to record your screen on Windows, Mac and phone](/blog/how-to-record-your-screen-windows-mac-phone). OBS earns its place for a webcam inset, switchable layouts or streaming.

## What OBS Studio is, and what it is not

OBS combines sources — your display, a single window, a webcam, a microphone, images and text — into a layout called a scene, then records that scene to a file or sends it live to a streaming service. It is maintained by the OBS Project as open-source software, free for personal and commercial use, and recordings carry no watermark.

It is not a video editor — trimming happens afterwards; see [free video editing software](/blog/best-free-video-editing-software-2026). Nor is it a streaming service: it sends video to a platform you choose. It runs on a computer, not a phone.

## Download safely and check your computer

Download only from obsproject.com or the official channels it links to. Type the address yourself, not via an advert or lookalike site, and check the address bar. Any site asking you to pay for OBS itself is not selling the genuine thing.

The official requirements are modest: Windows 10 or 11 with a DirectX 10.1-compatible graphics card; a Mac with Intel or Apple Silicon, an OpenGL 3.3-compatible graphics card and macOS 11 (Big Sur) or later; or Linux with an OpenGL 3.3-compatible graphics card and X or Wayland. Meeting those basics does not guarantee smooth recording, the OBS Project warns — the load depends on your encoder, resolution, frame rate and scene complexity. The setup wizard helps you judge that, so do not copy settings from someone else's computer.

## First launch: the Auto-Configuration Wizard

The wizard appears the first time you open OBS. The official Quick Start Guide makes it step one, because it optimises OBS for what you want to do, taking into account your hardware and, if you are streaming, your network conditions.

Choose what you mainly plan to do — recording and streaming are balanced differently — and accept the suggestions. A working baseline beats perfect settings you do not yet understand. Rerun it later via **Tools → Auto-Configuration Wizard**.

## Scenes and sources: the one idea to learn

A **scene** is one layout, like a shot in a television studio: "screen with webcam in the corner" is a scene, "webcam full screen" is another. A **source** is one element inside a scene. You build scenes from sources, then switch scenes while recording or streaming. OBS opens with one blank scene, so an empty preview at first is normal, not a fault.

| Source | What it shows | Use it when |
| --- | --- | --- |
| Display Capture | Your whole monitor | You will switch between apps |
| Window Capture | One chosen window | Only that app should appear |
| macOS Screen Capture | Display, window or app (macOS 13+) | You are on a recent Mac |
| Game Capture | A game, high performance (Windows) | Recording or streaming a game |
| Video Capture Device | Webcam or capture card | You want your face on screen |
| Image / Text | Picture, logo or words | A title or label |

Sources higher in the list sit in front, so a webcam added after display capture appears on top. The eye icon hides a source without deleting it.

## Build your first scene

For a screen tutorial with voice and an optional webcam:

1. In the **Sources** dock, click **+** and add **Display Capture** — or **macOS Screen Capture** on a recent Mac, or **Window Capture** if only one app should appear. Name it clearly, such as "Screen".
2. For a webcam inset, click **+** again, add **Video Capture Device**, then drag the red handles to shrink it into a corner that covers nothing important.
3. Close anything private and silence interruptions. Display Capture shows the whole monitor, notifications included.
4. Rename the scene, such as "Tutorial", by right-clicking it in the Scenes dock.

Resist overlays and extra scenes until this one records cleanly.

## Check your audio

By default OBS captures desktop audio and your microphone, but verify it. In the **Audio Mixer**, speak and watch the microphone meter move; play computer sound and watch the desktop meter. If a meter stays still or the wrong device is captured, open **Settings → Audio** and select devices manually.

Wear headphones so the microphone does not pick up your speakers and echo. Speak at normal volume: the meter should rise well without constantly hitting the top, which distorts.

## Recording settings and a test workflow

In **Settings → Output**, confirm the **Recording Path** so you know where files land, and keep the quality the wizard suggested. For format, the official recording guide recommends MKV, because the file is not corrupted if recording stops unexpectedly, such as a crash or power cut. Need MP4 later for an editor or upload? **File → Remux Recordings** converts the finished file.

Then test, as the Quick Start Guide strongly encourages. **Worked example — a ten-minute tutorial:**

1. Click **Start Recording** and record about a minute: introduce the topic, click the main steps, speak at normal volume.
2. Stop, open the file, and watch it fully. Right window? Webcam covering nothing vital? Voice clear? Computer sound sensible?
3. Fix one problem at a time and repeat the one-minute test until it is clean.
4. Record the full ten minutes in the same scene, changing nothing in between.

That minute finds a silent microphone early, not after ten. Publishing? Our free [Image Compressor](/tools/image-compressor) can shrink a large thumbnail before upload.

## Streaming and your stream key

Streaming uses the same scenes; only the destination changes. In **Settings → Stream**, connect your account or enter a stream key — a private code identifying your channel. Treat it like a password: never show it on screen, and reset it if exposed. Do a short private test first if your platform offers one.

## Who it is for, and who should skip it

OBS suits regular tutorials, webcam insets, layouts, game capture and streaming; saved scenes make setups repeatable. Skip it for one quick clip or phone recording — built-in tools are faster. Compare simpler options in the [best free screen recording software](/blog/best-free-screen-recording-software-2026).

## Common beginner mistakes

**Recording the whole desktop by accident.** Use Window Capture when only one app should appear, and silence notifications either way.

**Copying someone else's settings.** Settings for a powerful gaming PC can overwhelm a modest laptop. Run the wizard and test from your own baseline.

**Trusting audio without looking.** A muted microphone makes a silent file nothing can repair. Watch the meters, then listen to a test.

**Choosing a fragile format.** Prefer MKV, then remux to MP4 if needed.

**Showing your stream key.** Keep it off screen; reset it if it leaks.

## The bottom line

OBS Studio is free, open-source and watermark-free, and a first recording needs four habits: download from the official site, let the wizard set a baseline, build one scene from a screen source and your microphone, and prove it with a one-minute test. Add complexity only once the simple setup works every time. If the finished recording is too large to send, [compress the video without losing visible quality](/blog/how-to-compress-a-video-without-losing-quality) rather than recording again at a lower setting.

## Frequently Asked Questions

### Is OBS Studio really free, with no watermark?

Yes. It is free, open-source software from the OBS Project, with no watermark and no paid tier unlocking core features. A site asking you to pay for OBS itself is not offering the genuine program.

### What computer do I need?

Windows 10 or 11 with a DirectX 10.1-compatible graphics card, a Mac with Intel or Apple Silicon and macOS 11 or later, or Linux with an OpenGL 3.3-compatible graphics card. Smooth recording also depends on encoder, resolution, frame rate and scene complexity.

### Should I record in MKV or MP4?

The official guide recommends MKV because it survives an unexpected stop. Convert to MP4 afterwards with **File → Remux Recordings** if your editor or upload needs it.

### Why is my recording silent?

Usually the wrong microphone is selected or it is muted. Watch the Audio Mixer while speaking; if the meter does not move, choose devices in **Settings → Audio**, then test and play back a short recording.

### Do I need OBS, or is the built-in recorder enough?

For a quick clip, the built-in recorder on Windows, Mac or your phone is usually enough. Choose OBS for scenes, a webcam inset, game capture or streaming.

## Sources

- [Quick Start Guide — OBS Project](https://obsproject.com/kb/quick-start-guide)
- [System Requirements — OBS Project](https://obsproject.com/kb/system-requirements)
- [Sources Guide — OBS Project](https://obsproject.com/kb/sources-guide)
- [Standard Recording Output Guide — OBS Project](https://obsproject.com/kb/standard-recording-output-guide)
- [OBS Studio Overview Guide — OBS Project](https://obsproject.com/kb/obs-studio-overview)
- [Install Instructions — OBS Studio Wiki](https://github.com/obsproject/obs-studio/wiki/install-instructions)
