# Approval pipeline in n8n

These workflows take ANGWAY from an idea to a posted wool video. They are in `workflows/Angway_Len_01.json` to `_07.json`, plus `_07A_TikTok.json` and `_07B_Facebook.json`, separate from the older demo and from `Remotion_Wool_Claude_Codex.json`.

| Workflow | Who | What it does |
|---|---|---|
| 01 | n8n | Reads the Đời sống Word file and the ANGWAY documents (`AngwayAI/**/*.md` in the n8n files folder) |
| 02 | Codex | Checks Claude, Codex and TTS, then makes the ideas in one Codex call. **Start here.** |
| 03 | Claude | Writes narration and picture notes in the format of the wool video |
| 04 | You | Sends one Gmail with Duyệt, Yêu cầu sửa and Loại; checks for the answer every 2 minutes, for 24 hours |
| 05 | Claude + Codex | Makes one video at a time from the approved script |
| 06 | n8n | Mails each finished video to the people in `Người duyệt`, to watch only |
| 07 | n8n | Posts the video in two independent branches: TikTok (07A) and Facebook (07B) |
| 07A | Zernio | Uploads the original MP4 and hands it to TikTok |
| 07B | Meta Graph API | Uploads the original MP4 to the Angway Page as a reel |

- **Settings** are in `Task Configuration` of 02: `topic` (empty lets Codex choose), `quantity` (1 to 5), Codex model and effort. The daily schedule exists but is off.
- **Channel:** this pipeline only makes the Đời sống channel. Its source is a Word file in the root of the ANGWAY documents, `ANGWAY_Doi_song_Gia_tri_va_huong_kich_ban.docx`, which the person edits often. On every call 01 runs `scripts/angway-doc.mjs` over SSH, which turns the latest saved version into text; it comes first in the context and wins over the shared documents. A missing file, or one without its main sections, stops the run with a message.
- **Sections of the Word file** are its Heading 1 titles, found by a part of the title (lists at the top of the script). Ideas go to 02 only, sample scripts and the checklist to 03 only, everything else, new sections included, to both. A sample is sent only when its status says `đã duyệt`. What stands before the first Heading 1, and "Căn cứ", is for people. Each version used is copied to `backup/doi-song/` there.
- **ANGWAY documents** follow version 4 of the channel guide (19/12/2026). After the channel text, 01 sends `ANGWAY.md`, `rules/content.md`, `rules/knowledge.md`, plus `rules/storytelling.md` and `rules/script.md` for scripts. The shared files are not changed for this channel: 01 leaves out the sections listed in `skip` in `Select Context`, and list items and table rows that name the other two pillars. Renaming a skipped heading sends it again. The files in `prompts/` are not sent, because 02 and 03 have their own prompts. `rules/operations.md` (approval, stock, measuring) is for people and is not sent.
- **The approved words are final.** 04 passes the whole brief on. `job.json` then holds it as `approved`, and the `script` phase copies it without calling Claude.
- **Who approves:** the node `Người duyệt` in 04 lists the addresses that get the email and may answer it, separated by commas. Empty means the Gmail account of n8n, which may always answer. The first answer for a script counts; answers from other addresses are ignored. The project file leaves the list empty, so keep the live value when importing.
- **Yêu cầu sửa** sends the comment and the previous version back to 03, and a new email follows. Approved videos of the same email are made first, so two videos never render at once within a run. Do not start 02 again while a video is being made.
- **Codex calls:** one per run of 02, plus at most 15 pictures per video.
- **Value first:** ideas (02) settle one value about how people treat each other before the situation, and scripts (03) must reach it. The standard is in `rules/content.md` of the ANGWAY documents, section "Giá trị phải đọng lại"; of its three approved examples only the Đời sống one is sent.
- **Choosing ideas:** in the same single call, Codex drafts 8 to 12 ideas that start from that value and a need, rejects the weak ones and writes up the best. The drafts, with their weak points, are in `creative/creative-wool-ideas<run>/ideas-candidates.json`.
- **Repeated stories:** the `ideas` phase tells Codex the titles and messages of the latest 30 jobs, scripts that were rejected included.
- **The mailed video** is a copy of at most about 17 MB, because Gmail takes 25 MB per message; the `mail` phase writes it to `out/<job>-work/mail.mp4`. The original stays in `out/`. A failed email never stops the videos: the result of 05 then says `CHƯA GỬI ĐƯỢC`. To send one again, run 06 by hand with its `job_id` and `to`.
- **Posting** runs after 06 for videos that came through approval; 05 started by hand posts nothing. `Cấu hình đăng` in 07 sets `tiktok` to `tat`, `inbox` or `dang_thang` (public at once, with caption and AI label). The caption is the title, the core message and `hashtag`. The inbox ignores the caption and the AI label, so add both in the TikTok app.
- **Independent branches:** the steps of each branch in 07 continue on error, and each platform is called as its own workflow. A failure shows as `LỖI` in `Kết quả 07` and never stops the other branch, the mail or the next video.
- **Zernio limits:** 15 direct videos and 5 waiting inbox drafts per TikTok account in 24 hours. If 07A says it has not finished, look in Zernio before running it again, or the video may be posted twice.
- **Facebook** posts straight to the Page with the credential `Facebook Page Angway` (Header Auth, `Authorization` = `OAuth <Page token>`). `facebook` in 07 is `tat`, `nhap` (draft, seen in Meta Business Suite) or `dang_thang` (public at once). Both keep the caption and the AI label. Posts made while the Meta app is in Development mode are only visible to people with a role on the app, so publish the app before using `dang_thang`. Meta accepts reels of 3 to 90 seconds and 30 posts per Page in 24 hours. If 07B says it has not finished, look in Business Suite before running it again.
- **Checking Facebook:** `Angway_Len_07_Test_Facebook.json` checks the token, then sends one draft through 07B. Set `thu` to `ket_noi` to check the token only, or to `dang_thang` to post publicly at once.
- 01 and 03 to 07B must stay published. After editing one in n8n, publish it again, or the old version keeps running.
- 03 and 04 call each other, and n8n only publishes a workflow whose sub-workflows are published. On a fresh import, publish 01, 06, 07A, 07B, 07 and 05, then 04 with `Gọi lại 03 để sửa` disabled, then 03, then enable that node and publish 04 again.
- 05 can still be started by hand with the topic in `Normalize Input`; Claude then writes the script itself, without approval.

Not included yet: approval buttons for the finished video.
