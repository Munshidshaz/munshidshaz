# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page portfolio site template: plain HTML/CSS/JS, no build step, no frameworks, no package manager. Deployed as static files (GitHub Pages). There is no dev server, linter, or test suite — "running" this project means opening `index.html` in a browser or serving the directory with any static file server.

## Current state

This is a template being personalized for a specific person (Munshid) using their CV. `assets/Mohammed_Munshid_CV_1.md` holds the source CV data; `assets/Profile_picture.png` is their photo. Work in progress is filling `index.html` placeholders from that CV — see the placeholder table below before making content edits.

## File structure

- `index.html` — all page content and structure. This is the file to edit for personalizing text/links.
- `css/style.css` — all styling. Theme colors and design tokens are CSS custom properties at the top (`:root`, `[data-theme="dark"]`, `[data-theme="light"]`).
- `js/main.js` — theme toggle, mobile nav, typing effect, scroll-reveal animations, active-nav-link tracking, project card tilt effect.
- `js/particles.js` — standalone IIFE driving the animated particle-network canvas in the hero section.
- `assets/` — photo, project screenshots, CV file.

## Architecture notes

- **Theming**: dark/light mode is driven entirely by a `data-theme` attribute on `<html>`, toggled in `main.js` and persisted to `localStorage`. All colors are CSS variables redefined per-theme in `style.css`; there is no theme logic duplicated in JS beyond reading/writing the attribute. `particles.js` re-reads `--accent-1`/`--accent-2` via `getComputedStyle` and re-tints particles on theme change (observed via `MutationObserver`), so particle colors always follow the CSS variables rather than being hardcoded.
- **Accent color changes**: edit `--accent-1`/`--accent-2` in `css/style.css` — gradients, glows, and particle colors all derive from these two variables.
- **Animations respect `prefers-reduced-motion`**: both the typing effect (`main.js`) and the particle canvas (`particles.js`) check this media query and short-circuit to a static state if set. Preserve this when touching either.
- **Particle canvas performance**: `particles.js` pauses its `requestAnimationFrame` loop via `IntersectionObserver` when the hero is off-screen. Keep this pattern if modifying the animation loop.
- **Scroll reveal / active nav link**: both use `IntersectionObserver` against elements with class `.reveal` and `<section id="...">` respectively — sections need an `id` and nav links need a matching `href="#id"` and class `.nav-link` for active-state tracking to work.
- No JS module system or bundler — `main.js` and `particles.js` are loaded as plain `<script>` tags and rely on global DOM query timing (scripts are placed at the end of `index.html`).

## Editing content

Every personalizable value in `index.html` is bracketed like `[Your Name]` with an HTML comment `<!-- PLACEHOLDER: ... -->` directly above it. When filling these from a CV or markdown file:
- Replace bracketed tokens with real content; do not change class names, IDs, or HTML structure (JS and CSS both depend on the existing structure).
- `js/main.js`'s `ROLES` array (top of file) drives the hero typing effect and needs separate editing.
- Repeatable blocks (`article.project-card.reveal`, `div.skill-group.reveal`, `div.timeline-entry.reveal`) are copy-and-edit for adding entries; timeline entries must stay ordered most-recent-first.
- Full placeholder-to-location mapping is documented in `README.md` — consult it rather than re-deriving locations from scratch.

## Deployment

Static files pushed to a GitHub repo's `main` branch, served via GitHub Pages (Settings → Pages → Deploy from branch). No build/CI step.
