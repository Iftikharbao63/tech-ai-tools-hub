---
title: "How to Compress a Video Without Losing Quality"
slug: "how-to-compress-a-video-without-losing-quality"
image: "/images/how-to-compress-a-video-without-losing-quality.jpg"
imageAlt: "Original illustration of a large video file being squeezed into a smaller file while the picture on screen stays sharp"
description: "Compress a video without visible quality loss: choose the right codec, resolution and constant-quality setting in HandBrake, test a clip, and keep the original."
category: "How-To"
date: "2027-01-02"
updated: "2027-01-02"
author: "Tech & AI Tools Hub Editorial Team"
readingTime: 8
excerpt: "You cannot shrink a video with literally zero loss, but you can usually make it much smaller with no visible difference. The method is constant quality, the right resolution, and a short test clip before you commit."
tags: "video compression, HandBrake, H.264, file size, how-to"
featured: false
---

The short answer: keep your original, compress a copy at constant quality rather than a fixed file size, and use no more resolution or frame rate than viewers need. In HandBrake, start from its default **Fast 1080p30** preset, preview a short section, then encode. Its documentation says constant quality is what its default and most presets use, and to always use it without a specific reason not to.

Re-encoding is lossy, so "without losing quality" means no difference you can see at normal viewing size. For a bit-for-bit archive, keep the original and compress a copy — especially for captures made with [OBS Studio](/blog/obs-studio-for-beginners); see [how to record your screen on Windows, Mac and phone](/blog/how-to-record-your-screen-windows-mac-phone).

## Container versus codec

The **container** is the wrapper — MP4, MKV, WebM, MOV — holding video, audio and subtitles. The **codec** compresses the picture inside it — H.264, H.265 (HEVC), VP9 or AV1. A player must support both, so two .mp4 files can behave differently: one holding H.264 that plays everywhere, another H.265 that an older television refuses. Changing only the container barely shrinks a file. MDN's media formats guide goes deeper; the same idea applies to stills in our [JPG versus PNG versus WebP](/blog/jpg-vs-png-vs-webp-which-image-format) guide.

## The four levers that decide file size

Size is approximately bitrate multiplied by duration. Bitrate is how many bits per second the encoder spends.

| Lever | Effect | Risk if pushed too far |
| --- | --- | --- |
| Duration (trimming) | Removes seconds; size falls in proportion | None to what remains |
| Resolution | Fewer pixels need fewer bits; 4K to 1080p is a quarter of the pixels | Soft picture on large screens |
| Frame rate | Fewer frames per second to encode | Jerky motion in sport or games |
| Quality (RF/CRF) | Sets detail kept; bitrate follows | Blocking, smearing, banding |

**Illustrative worked example.** A ten-minute video averaging 8 megabits per second (Mbps) is roughly 8 × 600 seconds ÷ 8 bits per byte = 600 megabytes (MB). A constant-quality copy averaging 4 Mbps would be about 4 × 600 ÷ 8 = 300 MB, a saving of (600 − 300) ÷ 600 × 100 = 50 per cent; check any pair of sizes with our [Percentage Calculator](/tools/percentage-calculator). This is arithmetic, not a promise: constant quality lets bitrate rise for busy scenes and fall for still ones, so your result depends on movement and detail.

Trimming comes first: cutting a minute of blank screen saves more than any setting, at zero quality cost. Trim in an editor — see [the best free video editing software](/blog/best-free-video-editing-software-2026) — then compress.

## Choosing a codec: compatibility first

Newer codecs give smaller files at the same visible quality, but play in fewer places. Choose by where the video will be watched.

| Codec | Strength | Watch out for | Sensible use |
| --- | --- | --- | --- |
| H.264 (AVC) | Plays almost everywhere | Largest files of the four | Anything sent to other people |
| H.265 (HEVC) | Smaller than H.264 at similar quality | Patchy browser and older-device support | Your own library, if your devices play it |
| VP9 | Efficient, open, common on the web in WebM | Inconsistent phone-gallery support | Web video you control |
| AV1 | Most efficient; HandBrake offers it via SVT-AV1 | Slowest to encode; older devices may not decode it | Archiving, or web delivery with a fallback |

For most readers: H.264 in MP4. It is what HandBrake's General presets produce and what YouTube recommends for uploads. Use H.265 or AV1 only where you have verified playback.

## Compressing with HandBrake, step by step

Download HandBrake, free and open source, from handbrake.fr, the official site.

1. **Open your video** by dragging it in or using **Open Source**. Check the reported duration and resolution.
2. **Choose a preset.** Start with **Fast 1080p30**, the default, which HandBrake calls a good choice if you are just getting started: MP4, H.264, AAC stereo, broadly compatible. Presets cap output at their named maximum, so 4K is downscaled to 1080p, while 720p is never upscaled. If 60 fps motion matters, pick a 60p preset instead.
3. **Set a new destination name**, such as adding "-compressed", away from the original. Never overwrite the source.
4. **Check constant quality** on the **Video** tab. HandBrake's suggested RF ranges for x264/x265 are 18–22 for standard definition, 19–23 for 720p, 20–24 for 1080p and 22–28 for 4K; for SVT-AV1 at 1080p, 25–35. Lower RF means higher quality and a larger file for these encoders (Apple VideoToolbox reverses the direction), and RF is not comparable across encoders. Start mid-range.
5. **Preview the hardest section** — fast motion or dark detail, not a title card — using HandBrake's preview feature, and watch at full size. Blocking or smearing? Lower RF by two and preview again. Identical but still too large? Raise RF by two.
6. **Encode and verify.** Play the copy through, check audio sync, and compare sizes before deciding the original's fate.

## Constant quality versus a target file size

Sometimes size is fixed: an attachment limit or 25 MB form cap. Constant quality cannot promise an exact size. FFmpeg's H.264 guide says the same of CRF — recommended for most uses, scale 0–51, default 23, sane range about 17–28, +6 roughly halving bitrate — but a specific size needs two-pass encoding: analyse first, then spend a fixed budget wisely.

Use constant quality when size is flexible; two-pass only when a hard limit forces it. If the limit is far below what the video needs, shortening it or dropping to 720p beats strangling bitrate at 1080p. Before sending, read [how to share files safely online](/blog/how-to-share-files-safely-online).

## Do not over-compress the audio

Audio is a small share of most files. **Illustrative example:** stereo AAC at 128 kilobits per second for ten minutes is 128,000 × 600 ÷ 8 ≈ 9.6 MB. Halving it saves about 4.8 MB — under one per cent of the 600 MB example — while degrading voices. Keep the preset's AAC stereo track; YouTube recommends stereo upload audio at 384 kbps.

## 4K, uploads and freeing space

**Downscaling 4K to 1080p** is often the biggest saving: 3840 × 2160 has four times the pixels of 1920 × 1080, often invisibly different on a phone or laptop. Keep the 4K original for editing; share 1080p. For thumbnail stills, our [Image Compressor](/tools/image-compressor) shrinks JPGs — it does not compress video.

**Uploads differ.** YouTube re-encodes everything; its recommendations — MP4/H.264, AAC-LC at 48 kHz, your recorded frame rate, SDR about 8 Mbps at 1080p (24–30 fps), 12 Mbps at 48–60 fps, 35–45 Mbps at 4K (24–30 fps) — are not limits. Compressing hard first hurts twice, as the platform re-encodes your degraded copy.

**Freeing phone storage:** compress copies of long videos, back up originals elsewhere, then remove them from the phone. See [how to free up storage on Android and iPhone](/blog/how-to-free-up-storage-android-iphone-2026) for the wider clear-out.

## Common mistakes

**Overwriting the only copy.** Encode to a new file and verify before touching the original.

**Crushing quality at full resolution.** A heavily compressed 1080p video usually looks worse than clean 720p at the same size. Drop resolution first.

**Comparing RF across encoders.** RF is encoder-specific; judge by preview.

**Testing on an easy section.** A talking head compresses beautifully; confetti, water and gameplay do not.

**Re-compressing repeatedly.** Each re-encode discards more. Always start from the best source you have.

## Who it is for, and who should skip it

This suits sharing clips, archiving recordings and reclaiming storage. Skip it for an exact archival master, or where a platform accepts large uploads and re-encodes anyway.

## The bottom line

Trim first, use H.264 in MP4 unless you control playback, cap resolution and frame rate, encode at constant quality mid-range, preview the busiest section, and keep the original. For a hard size limit, two-pass encoding, a shorter clip or lower resolution beats guesswork.

## Frequently Asked Questions

### Can I compress with truly no quality loss?

Not by re-encoding: lossy codecs discard data by design. You can achieve no *visible* loss at normal viewing size. For a perfect copy, keep the original unchanged.

### What RF or CRF value should I use?

In HandBrake with x264/x265, start mid-range — about RF 20–24 at 1080p, 19–23 at 720p, 22–28 at 4K — then adjust by preview. FFmpeg's H.264 CRF defaults to 23, with roughly 17–28 sane. Lower means better quality, bigger file; values do not transfer between encoders.

### Why is my compressed file barely smaller?

The source was probably already efficiently compressed, or RF is very low (very high quality). Check you are not upscaling, raise RF by two, or downscale 4K to 1080p if viewers do not need 4K, previewing each change.

### Should I use H.265 or AV1 instead of H.264?

Only if every playback device supports it. They give smaller files at similar quality but patchier support, and AV1 encodes slowly. H.264 in MP4 is the safe sharing choice.

### How do I hit an exact size, such as 25 MB?

Use two-pass target-size encoding, or shorten and downscale until constant quality fits. Work backwards: size ≈ bitrate × duration, so 25 MB over 60 seconds allows roughly 3.3 Mbps total, including audio.

## Sources

- [Adjust quality — HandBrake documentation](https://handbrake.fr/docs/en/latest/workflow/adjust-quality.html)
- [Official presets — HandBrake documentation](https://handbrake.fr/docs/en/latest/technical/official-presets.html)
- [Encode/H.264 — FFmpeg wiki](https://trac.ffmpeg.org/wiki/Encode/H.264)
- [Recommended upload encoding settings — YouTube Help](https://support.google.com/youtube/answer/1722171)
- [Media formats — MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats)
