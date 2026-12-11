# Jhon Rix P. Begontes — Developer Portfolio

A React and Vite portfolio with a holographic interface, interactive project demos, and light/dark themes.

## Run locally

1. Install Node.js 24 or later.
2. Run npm ci.
3. Run npm run dev and open the local URL shown in the terminal.

## Build locally

Run npm run build to create the production site in dist. Use npm run preview to preview that build.

## Deploy with GitHub Pages

1. Create a GitHub repository for this project.
2. Push the project to the main or master branch.
3. In the repository, open Settings → Pages and choose GitHub Actions as the build and deployment source.
4. The included workflow builds and deploys the site on each push. The deployed URL appears in the workflow run and the github-pages environment.

The Vite configuration reads the repository name in GitHub Actions and sets the correct project-site path automatically. A repository named OWNER.github.io is served from the domain root.