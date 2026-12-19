# Automated Website Deployment (CI/CD)

![Deploy Static Website](https://github.com/Varsha-techh/devops-auto-deploy/actions/workflows/deploy.yml/badge.svg)

A static HTML/CSS/JS website automatically validated and deployed to **GitHub Pages** using **GitHub Actions** on every push to `main`.

## Pipeline Stages
1. **CI (`ci` job):** Verifies required files (`index.html`, `style.css`, `script.js`) exist and validates markup with **HTMLHint**. Fails fast if any error is found.
2. **CD (`deploy` job):** Runs only if CI passes. Injects the short Git commit SHA and IST deployment timestamp into `index.html`, then publishes to GitHub Pages.

## Live Site
https://varsha-techh.github.io/devops-auto-deploy/
