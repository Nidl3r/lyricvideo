# LyricVideo (Next.js + Remotion)

## Quick Start
1. Install Node 18+ and FFmpeg (must be on PATH).
2. `npm i` (or `pnpm i` / `yarn`)
3. `cp .env.local.example .env.local`
4. Dev server: `npm run dev` → http://localhost:3000
5. Create a project, upload audio, paste/import lyrics, Tap‑to‑Sync, tweak in Timeline, Preview, Export.

### Export Notes
- 1920×1080, 30fps, H.264 video, AAC audio.
- Loudness normalization: `loudnorm=I=-16:TP=-1:LRA=11` via ffmpeg filter.

### Folders
- `/uploads` and `/renders` are created at runtime. During dev, symlink them into `/public` or copy outputs to serve downloads.

### Known Limitations
- Render route is fire‑and‑forget. Use a worker/queue in production.
- Word-level highlight needs word timings; this build does line-level highlight.

## CLI Render (optional)
- Put a `project.json` shaped like `lib/types.ts` Project.
- Run: `npm run render` → `out.mp4`
