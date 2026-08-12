# After Series: Netlify deployment

## Content update flow

Notion is the source of truth. Netlify reads Notion only during a build and publishes a static site.

- A GitHub push to `main` starts a Netlify deploy.
- GitHub Actions starts a new Netlify build every day at **09:10 KST**.
- Open **Actions → Refresh Notion content → Run workflow** to update manually.

## First deployment

1. Create a GitHub repository and push this project to its `main` branch.
2. In Netlify, choose **Add new site → Import an existing project**, then select the GitHub repository.
3. Netlify reads `netlify.toml` automatically. The build command is `npm run build` and publish directory is `out`.
4. In **Project configuration → Environment variables**, add these values with the **Builds** scope:

   ```env
   NOTION_TOKEN=
   NOTION_WELCOME_PAGE_ID=
   NOTION_IDEA_DATABASE_ID=
   NOTION_IDEA_DATA_SOURCE_ID=
   NOTION_MEETING_DATABASE_ID=
   NOTION_MEETING_DATA_SOURCE_ID=
   ```

5. Deploy once from Netlify. Never commit `.env.local`.
6. In **Project configuration → Build & deploy → Continuous deployment → Build hooks**, create a hook for the `main` branch (recommended name: `GitHub Actions content refresh`).
7. In GitHub, open **Settings → Secrets and variables → Actions → New repository secret**. Create `NETLIFY_BUILD_HOOK` and paste the build-hook URL.
8. Go to **Actions → Refresh Notion content → Run workflow** and run it once to verify that it starts a Netlify deploy.

## Routine use

1. Edit a public Idea, Meeting, or the Welcome page in Notion.
2. Wait for the daily 09:10 KST refresh, or use **Run workflow** for an immediate update.
3. Check the Netlify Deploys page for the published result.
