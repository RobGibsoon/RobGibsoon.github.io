# Building my website with Claude Code: playbook

A step-by-step plan with ready-to-paste prompts. Each session is small on purpose: a short, focused session uses fewer tokens and gives better results than one long one.

Each step also teaches one Claude Code concept (marked **Learn**).

---

## Step 0: Setup (you, ~15 min, no Claude needed)

1. Create a **public** GitHub repo named exactly `<username>.github.io`.
2. Clone it and open a terminal in the folder.
3. Create this structure:
   ```
   CLAUDE.md          ← from this chat
   PLAYBOOK.md        ← this file
   .gitignore         ← containing one line: _source/
   css/
     tokens.css       ← from this chat (your palette, light + dark)
   _source/
     cv.pdf
     projects.md      ← your project notes
     photo.jpg
     images/          ← the project images you already have
     inspiration/     ← 3–5 screenshots of figma.com sections you like
   ```
   For the inspiration folder: go to figma.com, screenshot the hero, a feature section, a card grid and the footer. Claude Code can't "see" a website's design from its URL alone, but it can see screenshots.
4. Start Claude Code in that folder: `claude`

**Learn: CLAUDE.md** is read automatically at the start of every session. It's your project memory, so you never re-explain the goal. Keep it short; everything in it costs tokens on *every* session. Run `/context` once to see how much space it takes.

**Learn: `_source/` + .gitignore**: your raw notes stay on your machine and never end up in the public repo.

---

## Step 1: Write the content first (plan mode)

Copy is what sells you. Design comes second.

Press `Shift+Tab` until you see **plan mode on**, then paste:

```
Read @"_source/CV email-phone-free.pdf" and @_source/projects.md.
Draft all website copy into CONTENT.md following the page structure in CLAUDE.md:
hero line, highlights, about (why tech, max 80 words), featured projects
(pick the 2–3 strongest and explain why), other projects, experience, skills.
For every project use: hook (1 line) → problem → what I did → result (with numbers if they exist).
Mark anything you'd need from me as TODO. Don't invent numbers.
Before writing, ask me up to 5 questions about things the material doesn't answer.
```

Review CONTENT.md yourself, fix wording, answer TODOs. This is the step worth spending time on.

**Learn: plan mode**: Claude can read and think but can't edit files. Use it whenever the approach isn't obvious yet. Skip it for small, clear changes.
**Learn: `@file`**: points Claude straight at a file instead of letting it search around (searching costs tokens).

Then run `/clear`.

**Learn: `/clear`**: wipes the conversation (CLAUDE.md and your files stay). Do it between every step. It's the single biggest token saver.

---

## Step 2: Build the skeleton

```
Look at the screenshots in _source/inspiration/ first.
Build the site described in CLAUDE.md using the copy in @CONTENT.md.
css/tokens.css already exists; don't change it. Create: index.html,
css/style.css, js/main.js (theme toggle, scroll reveal), content/en.js,
assets/img/placeholder.svg. Copy my photo to assets/img/ as an optimized webp.
Keep it to these files. When done, list what you created and what I should check in the browser.
```

Open `index.html` in your browser and look at it on desktop and on a narrow window.

**Learn: Claude asks before acting.** It asks permission for edits and commands. Read what it wants to do; if you trust a repeated action, use `/permissions` to allow it.

`/clear`

---

## Step 3: Projects and images

Put your project images in `_source/images/` first, then:

```
Convert the images in @_source/images/ to webp (16:10, max 1600px, <300 KB)
into assets/img/projects/, and wire them into the project cards in content/en.js.
Use the placeholder for projects without images.
```

**Learn: paste screenshots.** If something looks off, take a screenshot, paste it into Claude Code (drag and drop or Ctrl+V) and say *"the project cards look cramped on mobile, see screenshot, fix spacing"*. A screenshot is cheaper and clearer than describing a layout in words.

`/clear`

---

## Step 4: Polish (repeat in small loops)

One concern per prompt, for example:

- `Polish the hero: stronger hierarchy, the photo should feel professional. Keep the copy.`
- `Check dark mode contrast on all sections and fix anything below WCAG AA.`
- `Make everything look right at 375px width.`
- `Add subtle fade-in on scroll, respect prefers-reduced-motion.`

**Learn: `Esc` and `/rewind`**: press `Esc` to stop Claude mid-way. Press `Esc` twice (or `/rewind`) to undo back to an earlier point, code included. Use it freely to try bold ideas.
**Learn: when to `/clear` vs keep going.** If you've corrected Claude twice on the same thing, `/clear` and write one better prompt. A fresh session beats a long correction thread.
**Learn: `/model`**: switch to a lighter model for routine tweaks (spacing, colours) and save the stronger one for copywriting and layout decisions.

---

## Step 5: Publish

```
Prepare for GitHub Pages: add an empty .nojekyll file, add meta tags
(title, description, Open Graph image for link previews, favicon),
check that _source/ is ignored, then show me git status. Don't push yet.
```

Check `git status` yourself: nothing from `_source/` should be listed. Then commit and push (or ask Claude to). On GitHub go to **Settings → Pages → Deploy from a branch → main / (root)**. After a minute, the site is live at `https://<username>.github.io`.

**Learn: Claude and git.** Claude can commit and push for you, but always look at what's staged first. Once something is pushed to a public repo, it stays in the history.

---

## Step 6: Get a second opinion (subagent)

```
Use a subagent to review the live site's content as a skeptical tech recruiter
with 30 seconds. Read only index.html and content/en.js. Report the 5 most
important improvements, ranked. Don't change any files.
```

**Learn: subagents** do work in their own separate context and send back only a summary, so your main session stays clean. They're good for reviews and research, and a fresh pair of eyes that didn't write the code is a more honest critic. They do cost extra tokens, so use them for a review like this, not for routine edits.

---

## Step 7: Make adding projects a one-liner (your first skill)

Create `.claude/skills/add-project/SKILL.md`:

```markdown
---
name: add-project
description: Add a new project to the website from my notes
disable-model-invocation: true
---
Add the project described in $ARGUMENTS to content/en.js (and content/de.js if it exists).
1. Write: hook (1 line), problem → what I did → result (2–3 sentences), tech tags.
2. If an image is in _source/images/ matching the project, convert it to webp (16:10, <300 KB) into assets/img/projects/.
3. Don't invent numbers; ask me if a result is missing.
4. Tell me what to check in the browser.
```

From then on: `/add-project my new Kaggle project, notes in @_source/kaggle.md`

**Learn: skills** are reusable instructions that load only when used, unlike CLAUDE.md which loads every time. Turn anything you repeat into a skill.

---

## Later
- **German version:** `Translate content/en.js into content/de.js (Swiss-appropriate German, Swiss spelling with "ss", formal but warm) and enable the language toggle.`
- **Custom domain** (e.g. `robinmuster.ch`): buy one, then Settings → Pages → Custom domain.
- **MCP servers / browser control:** not needed for this project. Pasting your own screenshots is cheaper. Worth exploring later for projects that touch other tools (Notion, Figma, databases).

## Token cheat sheet
| Do | Why |
|---|---|
| `/clear` between steps | Old conversation is re-sent with every message |
| `@file` instead of "find the file" | Avoids Claude searching the whole folder |
| One concern per prompt | Small diffs, fewer retries |
| Paste screenshots | Clearer than describing layouts |
| Lighter model for small tweaks | Saves your stronger model's limits |
| Check usage with `/usage` | Know where you stand before a big step |
