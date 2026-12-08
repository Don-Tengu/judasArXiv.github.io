# JudasArXiv Public Blog (`public-blog/`)

Public-facing blog modeled on the kinetic `../prototype.html` layout (full-screen auto-fitted Topic Stage, letter-by-letter transitions, click/Enter sliding post drawer, `←` / `→` topic switching, and `Theme` light/dark toggle) with a clean neutral paper/obsidian color palette, English UI, and **English / 繁體中文** article switching—compiled from `public-blog/posts/`.

## Commands

```bash
# Build static site into public-blog/dist/
node public-blog/build.mjs

# Live dev server with auto-rebuild on post/src edits (http://localhost:4322)
node public-blog/dev.mjs

# Run unit & integration tests
node --test public-blog/tests/build.test.mjs
```
