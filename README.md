# Lakshmi Portfolio

A professional portfolio website built with React, Vite, and a custom CSS design system.

## Project Structure

- `src/components`: UI components (Hero, About, Skills, Projects, Contact).
- `src/index.css`: Global styles and design system variables.
- `src/App.tsx`: Main application layout.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run local server:
   ```bash
   npm run dev
   ```

## Deployment to GitHub Pages

Since the GitHub CLI was not available, follow these manual steps to deploy:

1. **Create a Repository:**
   - Go to [GitHub.com/new](https://github.com/new).
   - Create a repository named `lakshmi-portfolio`.

2. **Connect Remote:**
   Run the following commands in your terminal:
   ```bash
   git remote add origin https://github.com/<YOUR_USERNAME>/lakshmi-portfolio.git
   git branch -M main
   git push -u origin main
   ```
   *(Replace `<YOUR_USERNAME>` with your actual GitHub username)*

3. **Deploy:**
   Run the deployment script:
   ```bash
   npm run deploy
   ```

4. **Verify:**
   - Your site should be live at `https://<YOUR_USERNAME>.github.io/lakshmi-portfolio/`.
   - Go to repository Settings > Pages to ensure the source is set to `gh-pages` branch.

## Resume
The resume is linked in the Hero section and stored in `src/assets`.
