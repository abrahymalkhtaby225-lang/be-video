# be-video

مشروع Remotion لفيديوهات BE CENTER.

## التشغيل

```bash
npm install
npm run dev     # فتح Remotion Studio
npm run build   # تصدير الفيديو إلى out/be-center-intro.mp4
```

## الفيديوهات

- `BeHema` — موشن جرافيك لإعلان الامتحانات (24.6 ثانية) بالتعليق الصوتي الأصلي `public/be-hema-voiceover.m4a`، خط Alexandria للعناوين وIBM Plex Sans Arabic للنصوص. التصدير: `npx remotion render BeHema out/be-hema-motion.mp4`

- `BeCenterIntro` — فيديو عمودي 1080x1920، 10 ثوانٍ، 30fps، خط Noto Sans Arabic Bold.

مهارات Remotion مثبّتة في `.claude/skills` عبر `npx skills add remotion-dev/skills`.
