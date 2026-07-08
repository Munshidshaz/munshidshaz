# Portfolio Website Template

A fast, single-page portfolio built with plain HTML, CSS and JavaScript — no build step, no frameworks. Works on GitHub Pages as-is. Features: dark/light theme toggle, animated particle-network hero, typing effect, scroll-reveal animations, glassmorphism project cards, and a fully responsive layout.

## File structure

```
├── index.html      # All page content — this is where you edit your info
├── css/style.css   # Styling; theme colors at the top
├── js/main.js      # Theme toggle, typing effect, scroll animations
├── js/particles.js # Hero particle background
└── assets/         # Put your photo, project screenshots, and CV here
```

---

## Placeholder reference

> **For Claude Code / AI assistants:** every value that needs personalizing is wrapped in
> square brackets like `[Your Name]`, and each placeholder block in `index.html` has an
> HTML comment starting with `PLACEHOLDER:` directly above it. To fill in this portfolio
> from a CV or markdown file, replace every bracketed token below with the person's real
> information and remove the brackets. Do not change any class names, IDs, or structure.

### index.html

| Placeholder | Location (section) | Replace with |
|---|---|---|
| `[Your Name]` | `<title>`, meta description, Open Graph tags, hero, footer | Full name (e.g. `Munshid Shan`) |
| `[YN]` | Navbar logo | Initials or short name |
| `[A short, punchy line about what you do — …]` | Hero tagline | 1–2 sentence personal pitch |
| `[First paragraph — …]` / `[Second paragraph — …]` | About | 2 short paragraphs about yourself |
| `[Your City, Country]` | About quick facts | Location |
| `[Current Role @ Company]` | About quick facts | Current job title and employer |
| `[An interest, e.g. Home-lab tinkerer]` | About quick facts | A personal interest |
| `href="#"` on **Download CV** button | About | Path to CV, e.g. `assets/cv.pdf` |
| `[Project One/Two/Three Title]` | Projects | Real project names |
| `[One or two sentences describing what this project does…]` | Projects | Project descriptions |
| `[Docker]`, `[Ansible]`, `[AWS]`, etc. | Project tags | Technologies actually used per project |
| `href="#"` on project GitHub / live-site icons | Projects | Repo URL and live URL (delete an icon `<a>` if not needed) |
| `[AWS]`, `[Cisco]`, `[Linux]`, etc. | Skills chips | Real skills per category |
| `[2023 — Present]`, `[Year — Year]` | Experience timeline | Real date ranges |
| `[Job Title]` / `[Previous Job Title]` | Experience timeline | Real job titles |
| `[Company Name]` | Experience timeline | Employer names |
| `[Short description of your responsibilities…]` | Experience timeline | 1–2 line achievement summaries |
| `[University Name]` / `[Institution Name]` | Education timeline entries | Where each qualification was earned |
| `[Optional: dissertation topic…]` etc. | Education timeline entries | Optional detail, or delete the `<p>` |
| `[A friendly line inviting people to reach out…]` | Contact | Short invitation to contact you |
| `your.email@example.com` | Contact "Say Hello" button (`mailto:`) | Real email address |
| `href="#"` on GitHub / LinkedIn / X icons | Contact | Real profile URLs (delete unused icons) |

Education titles (MSc Computer Networking & Cyber Security, BSc Computer Networking, National Diploma in Computing & Information, Secondary Degree in Software Engineering) are already filled in — only the institutions, years and optional details need adding.

### js/main.js

| Placeholder | Replace with |
|---|---|
| `ROLES` array (top of file) | The rotating job titles typed in the hero |

### Images

| What | How |
|---|---|
| Profile photo | Put image in `assets/`, then in the About section replace the `<div class="photo-placeholder">…</div>` with `<img src="assets/your-photo.jpg" alt="Your Name">` |
| Project screenshots | Replace each `<div class="image-placeholder">…</div>` with `<img src="assets/project1.jpg" alt="Project name screenshot">` |

---

## How to add / remove content

- **Add a project:** copy an entire `<article class="project-card reveal">…</article>` block and edit it. Remove one by deleting the block.
- **Add a skill category:** copy a `<div class="skill-group reveal">…</div>` block.
- **Add a timeline entry:** copy a `<div class="timeline-entry reveal">…</div>` block. Entries appear top-to-bottom in the order written — keep most recent first.
- **Change accent colors:** edit `--accent-1` and `--accent-2` at the top of `css/style.css`; every gradient, glow and highlight follows automatically.

## Deploy to GitHub Pages

1. Create a repo (for a `username.github.io` URL, name it exactly that; otherwise any name works).
2. Push these files to the repo root on the `main` branch.
3. On GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / root → Save**.
4. The site goes live at `https://username.github.io/` (or `https://username.github.io/repo-name/`) in a minute or two.
