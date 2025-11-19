# Pyrrha Site

The Pyrrha Site is the official website of the Pyrrha blockchain project — a next-generation, ASIC-resistant Proof-of-Work cryptocurrency designed for solo miners and long-term sustainability.

This repository contains the full front-end codebase for the Pyrrha website, built using a modern, fast, and lightweight stack.

## Live Website

The production site is automatically deployed on Cloudflare Pages:

https://pyrrha-site.pages.dev

Hosting is provided via Cloudflare’s global edge network.

## Tech Stack

- React (Vite)
- TypeScript
- Material UI (MUI)
- Emotion (MUI styling engine)
- React Router
- Cloudflare Pages for automatic deployments

## Project Structure

pyrrha-site/
|
|-- src/
|   |-- components/        Reusable UI components
|   |-- layout/            App layout, navbar, footer
|   |-- pages/             Individual site pages
|   |-- theme/             MUI theme configuration
|   |-- main.tsx           App entrypoint
|
|-- public/                Static assets
|-- package.json
|-- tsconfig.json
|-- vite.config.ts

## Key Features

- Fast build system powered by Vite
- Native dark UI using MUI
- Fully responsive layout
- Client-side navigation using React Router v7
- Automatic deployments on Cloudflare Pages
- Every push to main triggers a rebuild and deploy

## Local Development

Clone the repository:

git clone https://github.com/Pyrrha-Foundation/pyrrha-site
cd pyrrha-site

Install dependencies:

npm install

Start the development server:

npm run dev

Local server will run at:
http://localhost:5173

## Deployment (Cloudflare Pages)

The project uses Cloudflare Pages GitHub integration.

Build settings:

Framework preset: React (Vite)
Build command: npm run build
Output directory: dist

Every push to the main branch triggers:
- Install dependencies
- TypeScript build
- Vite build
- Deployment to Cloudflare CDN

No manual deployment is required.

## Branching Strategy

main        Production branch, auto-deploys
feature/*   Feature branches, merged through Pull Requests
dev         Optional staging branch

Example:

git checkout -b feature/sticky-footer
git push -u origin feature/sticky-footer

Then create a Pull Request and merge into main.

## License

This project is licensed under the MIT License.

## Contributing

Contributions are welcome.  
Open issues or submit Pull Requests for improvements.

## Related Pyrrha Repositories

- Pyrrha Core (blockchain)  [planned]
- Pyrrha Wallet              [planned]
- Pyrrha Documentation       [planned]

© Pyrrha Foundation
